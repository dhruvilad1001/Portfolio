import { Component } from '@angular/core';
import Typed from 'typed.js';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'portfolio';
  projects = [
  {
    title: 'LinkedIn Profile Scraper',
    description: 'A Flask-based web application that automates LinkedIn profile data extraction and organization using'+
'Selenium and BeautifulSoup. Features include data validation, real-time analytics, and Excel export',
    techStack: ['Python', 'MongoDB', 'Selenium WebDriver','BeautifulSoup4', 'JavaScript', 'Jinja2 Templates', 'OpenPyXL','XlsxWriter'],
    github: 'https://github.com/dhruvilad1001',
    imgUrl: ''
  },

  {
    title: 'House Rental Management System (HRMS)',
    description: 'A web-based application designed to simplify property rental operations for landlords, tenants, and administrators.',
    techStack: ['Visual Studio 2022',' ASP.NET', 'HTML', 'CSS', 'Bootstrap' ,' MSSQL Server'],
    github: 'https://github.com/dhruvilad1001',
    imgUrl: ''
  },

  {
    title: 'Online Bookstore Application',
    description: ':This project is a full-stack e-commerce web application built using the MERN stack with Bootstrap 5 for responsive design. It enables users to browse, purchase, and manage books online while providing admins with powerful tools for inventory and order management.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap 5', 'JWT', 'bcrypt', 'Mongoose ODM'],
    github: 'https://github.com/dhruvilad1001',
    imgUrl: ''
  }
];

 
  ngAfterViewInit() {
 new Typed('#typing', {
  strings: [
    "Software Developer",
    "MERN Stack Developer",
    "IoT Enthusiast",
    "Data Analytics"
  ],
  typeSpeed: 60,
  backSpeed: 40,
  loop: true
});
  }
}
