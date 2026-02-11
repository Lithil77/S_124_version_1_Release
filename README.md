# NC-S100-S124-App
#s124Navigational Warnings

s124Navigational Warnings is a web application designed to display navigational warnings for maritime users. It is built with Vite and React to provide a fast and responsive user experience.

## Table of Contents

- [Background](#background)
- [Pre-requistes](#prerequistes)
- [Install](#install)
- [Usage](#usage)
- [License](#license)

## Background
Real-time display of navigational warnings
Responsive design for seamless viewing on desktop and mobile
Environment-based configuration for development and production

## Prerequisites
1. Node.js and npm
--Ensure you have Node.js installed, as React projects rely on it to manage dependencies and run scripts.

```sh
$ node -v
$ npm -v 
```

2. Git (Optional but Recommended)
For cloning the project repository and managing version control, Git is helpful.

Download Git: Git Official Website [git](https://git-scm.com/)
```sh
$ git --version 
```
3. Code Editor
Use a modern code editor, like (Visual Studio Code) for an enhanced development experience.

4. Docker(Deployment & Dependency Management)
Docker can be used to containerize the application, making deployment and dependency management easier.
Download Docker: Docker Official Website (https://www.docker.com/)

5. Environment Variables

This project may requires environment variables. Check for an .env.development and .env.production files for required configurations.

6. Geoserver Setup
    1. Ensure that Apache Tomcat is installed and configured on your system
    2. Copy the geoserver.war file in to tomcat directories webapps folder
    3. Open command prompt/bash, Navigate to the bin folder of tomcat directory and start GeoServer by using the below commands
      ```sh
      ./startup.sh
      or
      ./startup.bat
      ```
    4. Access GeoServer

        1. Open a browser and navigate to: http://localhost:8080/geoserver
        2. Default credentials: 
            - **Username**: `admin`  
            - **Password**: `geoserver`  

    5. Modify the store(NC_S100ws_ds) credentials(host,port,database,schema) to the required/intended database credentials.

## Install
This project uses [node](http://nodejs.org) and [npm](https://npmjs.com). Go check them out if you don't have them locally installed.

```sh
$ cd NC_S100_S124_App
$ npm install --global 
```

## Usage
To modify the configuration URLs of the application (e.g., API endpoints, Geoserver, and third-party APIs), you need to update the environment files used for different stages of deployment.

Steps:

For Development:
Update the .env.development file with the required URLs and keys for development.

VITE_GEOSERVER_URL=`<GeoserverIP>:<Port>`  
VITE_API_URL=`<APIIP>:<Port>`  


For Production:
Update the .env.production file with the appropriate URLs and keys for production.

VITE_GEOSERVER_URL=`<GeoserverDomainIP>`  
VITE_API_URL=`<APIDomainIP>`  


#Running the Application:
Development Mode:
To start the application in development mode with hot-reloading

```sh
$ npm run dev
```

Production Mode:
To start the application in development mode with hot-reloading

```sh
$ npm run build
```

## License