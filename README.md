# 🔍 FindFusion – Smart Lost & Found Management System

**FindFusion** is a web-based Lost and Found Management System designed to help users report lost and found items and identify potential matches through intelligent multimodal matching.

The project aims to simplify the process of recovering lost belongings using text-based and image-based information.

## 🚀 Key Features

- **User Authentication:** User registration and login.
- **Lost Item Reporting:** Report items that have been lost.
- **Found Item Reporting:** Submit details of items that have been found.
- **Multimodal Matching:** Match items using category, location, date, time, text descriptions, and images.
- **AI-Based Image Matching:** Support image-based similarity analysis.
- **Match Notifications:** Notify users about potential matching items.
- **User-Friendly Interface:** Simple and responsive web interface.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Django | Web framework |
| SQLite | Database |
| HTML5 | Frontend structure |
| CSS3 | Styling |
| JavaScript | Frontend interaction |
| Bootstrap | Responsive design |
| AI / ML | Intelligent item matching |

## 📂 Project Structure

```text
FindFusion/
│
├── find_fusion/
│   └── Django project configuration
│
├── fusion/
│   └── Main application
│
├── templates/
├── static/
├── manage.py
├── requirements.txt
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sorathiya-nagma/FindFusion.git
```

### 2. Navigate to the Project

```bash
cd FindFusion
```

### 3. Create a Virtual Environment

```bash
python -m venv .venv
```

### 4. Activate the Environment

**Windows:**

```bash
.venv\Scripts\activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Apply Database Migrations

```bash
python manage.py migrate
```

### 7. Run the Development Server

```bash
python manage.py runserver
```

Open your browser and visit:

`http://127.0.0.1:8000/`

## 👩‍💻 Project Team

| Team Member | Contribution |

| Nagma Sorathiya | Backend Development & AI Integration |
| Mahi Pandya | Frontend Development |



## 🎯 Project Objective

The main objective of FindFusion is to develop an intelligent and accessible platform that connects people who have lost belongings with people who have found them.

By combining web technologies with multimodal AI-based matching, the system aims to make the lost-and-found process easier and more efficient.



**Developed with ❤️ by Team FindFusion.**
