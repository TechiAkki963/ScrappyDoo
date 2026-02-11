import requests
from bs4 import BeautifulSoup
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager
import random
import time
from config import Config

class WebScraper:
    def __init__(self):
        self.config = Config()
        
    def get_random_user_agent(self):
        """Get a random user agent from the config"""
        return random.choice(self.config.USER_AGENTS)
    
    def scrape_with_requests(self, url):
        """Scrape using requests + BeautifulSoup (fast, for static content)"""
        try:
            headers = {
                'User-Agent': self.get_random_user_agent(),
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.5',
                'Accept-Encoding': 'gzip, deflate, br',
                'Connection': 'keep-alive',
                'Upgrade-Insecure-Requests': '1'
            }
            
            response = requests.get(
                url, 
                headers=headers, 
                timeout=self.config.REQUEST_TIMEOUT,
                allow_redirects=True
            )
            response.raise_for_status()
            
            soup = BeautifulSoup(response.content, 'lxml')
            return self.extract_data(soup, url)
            
        except Exception as e:
            raise Exception(f"Requests scraping failed: {str(e)}")
    
    def scrape_with_selenium(self, url):
        """Scrape using Selenium (for dynamic/JavaScript-heavy sites)"""
        driver = None
        try:
            chrome_options = Options()
            if self.config.HEADLESS:
                chrome_options.add_argument('--headless')
            chrome_options.add_argument('--no-sandbox')
            chrome_options.add_argument('--disable-dev-shm-usage')
            chrome_options.add_argument('--disable-gpu')
            chrome_options.add_argument(f'user-agent={self.get_random_user_agent()}')
            chrome_options.add_argument('--disable-blink-features=AutomationControlled')
            chrome_options.add_experimental_option("excludeSwitches", ["enable-automation"])
            chrome_options.add_experimental_option('useAutomationExtension', False)
            
            service = Service(ChromeDriverManager().install())
            driver = webdriver.Chrome(service=service, options=chrome_options)
            
            driver.execute_script("Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
            
            driver.get(url)
            
            # Wait for body to load
            WebDriverWait(driver, self.config.SELENIUM_TIMEOUT).until(
                EC.presence_of_element_located((By.TAG_NAME, "body"))
            )
            
            # Additional wait for dynamic content
            time.sleep(3)
            
            page_source = driver.page_source
            soup = BeautifulSoup(page_source, 'lxml')
            
            return self.extract_data(soup, url)
            
        except Exception as e:
            raise Exception(f"Selenium scraping failed: {str(e)}")
        finally:
            if driver:
                driver.quit()
    
    def extract_data(self, soup, url):
        """Extract structured data from BeautifulSoup object"""
        data = {
            'url': url,
            'title': '',
            'metadata': {},
            'headings': [],
            'paragraphs': [],
            'links': [],
            'images': [],
            'tables': [],
            'lists': []
        }
        
        # Extract title
        title_tag = soup.find('title')
        if title_tag:
            data['title'] = title_tag.get_text(strip=True)
        
        # Extract meta tags
        meta_tags = soup.find_all('meta')
        for meta in meta_tags:
            name = meta.get('name') or meta.get('property', '')
            content = meta.get('content', '')
            if name and content:
                data['metadata'][name] = content
        
        # Extract headings (h1-h6)
        for i in range(1, 7):
            headings = soup.find_all(f'h{i}')
            for heading in headings:
                text = heading.get_text(strip=True)
                if text:
                    data['headings'].append({
                        'level': i,
                        'text': text
                    })
        
        # Extract paragraphs
        paragraphs = soup.find_all('p')
        for p in paragraphs:
            text = p.get_text(strip=True)
            if text and len(text) > 20:  # Filter out very short paragraphs
                data['paragraphs'].append(text)
        
        # Extract links
        links = soup.find_all('a', href=True)
        seen_links = set()
        for link in links:
            href = link.get('href', '')
            text = link.get_text(strip=True)
            if href and href not in seen_links and not href.startswith('#'):
                seen_links.add(href)
                # Make relative URLs absolute
                if href.startswith('/'):
                    from urllib.parse import urljoin
                    href = urljoin(url, href)
                data['links'].append({
                    'text': text or 'No text',
                    'url': href
                })
        
        # Extract images
        images = soup.find_all('img')
        seen_images = set()
        for img in images:
            src = img.get('src', '')
            alt = img.get('alt', '')
            if src and src not in seen_images:
                seen_images.add(src)
                # Make relative URLs absolute
                if src.startswith('/'):
                    from urllib.parse import urljoin
                    src = urljoin(url, src)
                data['images'].append({
                    'src': src,
                    'alt': alt or 'No description'
                })
        
        # Extract tables
        tables = soup.find_all('table')
        for idx, table in enumerate(tables):
            table_data = {
                'index': idx,
                'headers': [],
                'rows': []
            }
            
            # Extract headers
            headers = table.find_all('th')
            if headers:
                table_data['headers'] = [th.get_text(strip=True) for th in headers]
            
            # Extract rows
            rows = table.find_all('tr')
            for row in rows:
                cells = row.find_all(['td', 'th'])
                if cells:
                    row_data = [cell.get_text(strip=True) for cell in cells]
                    if row_data:
                        table_data['rows'].append(row_data)
            
            if table_data['rows']:
                data['tables'].append(table_data)
        
        # Extract lists (ul, ol)
        lists = soup.find_all(['ul', 'ol'])
        for lst in lists:
            list_items = lst.find_all('li', recursive=False)
            if list_items:
                items = [li.get_text(strip=True) for li in list_items if li.get_text(strip=True)]
                if items:
                    data['lists'].append({
                        'type': lst.name,
                        'items': items
                    })
        
        return data
    
    def scrape(self, url):
        """Main scraping method with fallback strategy"""
        if not url.startswith(('http://', 'https://')):
            url = 'https://' + url
        
        # Try requests first (faster)
        try:
            print(f"Attempting to scrape {url} with requests...")
            return self.scrape_with_requests(url)
        except Exception as e:
            print(f"Requests failed: {str(e)}")
            print("Falling back to Selenium...")
            
            # Fallback to Selenium
            try:
                return self.scrape_with_selenium(url)
            except Exception as selenium_error:
                raise Exception(f"Both scraping methods failed. Last error: {str(selenium_error)}")
