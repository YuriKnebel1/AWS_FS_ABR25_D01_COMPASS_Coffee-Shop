# Coffee Shop

A fully responsive coffee shop website built for the CompassUOL AWS_FS_ABR25_D01 challenge.  
Replicates fielmente o protótipo no Figma usando apenas HTML, CSS e JavaScript puros.

---

## Description

The Coffee Shop project faithfully replicates a Figma prototype, featuring:
- Hero section with background image
- Dynamic “New Items” cards loaded from JSON
- Filterable product table
- Customer testimonials carousel
- Email subscription with validation and LocalStorage persistence

---

## Features

- Static layout based on Figma design  
- Dynamic “New Items” section (from `data/all-items.json`)  
- Product filters by `type`  
- Scrollable product table  
- Slick carousel for testimonials (`data/feedbacks.json`)  
- Email subscription & “Unsubscribe” via LocalStorage  
- CSS hover effects on buttons  
- Semantic HTML with BEM naming  
- Separation of concerns (HTML / CSS / JS)

---

## Technologies

- **HTML5**  
- **CSS3**  
- **JavaScript (ES6+)**  
- **Slick Carousel** (local import)  
- **LocalStorage API**

---

## Project Structure
/ <br/>
├── index.html <br/>
├── README.MD <br/>
├── styles/ <br/>
│ └── index.css <br/>
├── scripts/ <br/>
│ ├── index.js <br/>
│ ├── subscribe.js <br/>
│ ├── testimonials.js <br/>
├── data/ <br/>
│ ├── all-items.json <br/>
│ └── feedbacks.json <br/>
├── libs/ <br/>
│ └── slick/ <br/>
├── assets/ <br/>
│ └── images/ <br/>
