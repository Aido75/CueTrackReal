CueTrack - Billiards Performance Tracker
Developed by Aidan Bell

-------------------------------------------------------------------------------------About CueTrack
-------------------------------------------------------------------------------------

CueTrack is a web-based application I developed to keep score of my 8-Ball games and practice sessions so that I could view my overall performance over time.

I wanted to create something that I could actually use outside of the class that this was created for. Something that I could setup and use whenever I get a chance to play a few rounds. 

Users can record, edit and delete games and practice sessions, view their history and track their improvements with the statistics graphs.

-------------------------------------------------------------------------------------
Tech used
-------------------------------------------------------------------------------------

- Jave 21
- Spring Boot
- Spring Data
- MySQL
- HTML
- CSS
- JavaScript
- Chart.js
- Maven

-------------------------------------------------------------------------------------Setup
-------------------------------------------------------------------------------------

SetupScript.sql 
Creates the Database and its tables

DummyData.sql
Populates the Database with example data. Allowing the app to function without manually inputting data. 

WARNING ClearDatabase.sql will clear ALL recorded games. 

-----------------------------------------------------------------------------------Running CueTrack
-----------------------------------------------------------------------------------

1. Make sure Java 21 and MySQL are installed.

2. Open MySQL Workbench and connect to your local
   MySQL server.

3. Run SetupScript.sql to create the database.

4. Run DummyData.sql if you would like to test the
   application with sample data.

5. Open the project in your preferred IDE.

6. Navigate to the following file:

   src/main/resources/application.properties

7. Update the database username and password to
   match your local MySQL credentials.

8. Run CuetrackApplication.java.

9. Open a web browser and navigate to:

   http://localhost:8080
-----------------------------------------------------------------------------------Additional Info
-----------------------------------------------------------------------------------

An internet connection is currently required to load Chart.js for the graphs on the statistics page.

MySQL and the Spring Boot app must remain running while using CueTrack

To reset the demonstration, run ClearDatabase.sql followed by DummyData.sql

