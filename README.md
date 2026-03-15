# Django Back-End Development

A simple Django web application demonstrating basic back-end development concepts including project structure, templates, static files, and routing.

## Project Overview

This project was created to demonstrate how a Django application works with:

- Django project and app structure
- URL routing
- Views
- HTML templates
- Static files (CSS & JavaScript)
- Template inheritance
- Component-based layout

The project includes multiple pages such as Home, About, Features, and Contact.

---

## Project Structure

```text
Django_back-end_development/
|
|-- manage.py
|-- config/                         # Main Django project
|   |-- settings.py
|   |-- urls.py
|   |-- asgi.py
|   `-- wsgi.py
|
`-- myapp/                          # Django application
    |-- views.py
    |-- models.py
    |-- urls.py
    |-- admin.py
    |-- static/
    |   |-- style.css
    |   `-- scripts.js
    |
    `-- templates/
        |-- base.html
        |-- index.html
        |-- about.html
        |-- contact.html
        |-- features.html
        `-- components/
            |-- navbar.html
            |-- footer.html
            `-- background.html
```

---

## License

This project is for educational purposes.

---

## Author

Created by **Al Sakib**
