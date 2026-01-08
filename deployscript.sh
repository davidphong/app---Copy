#!/bin/sh
# Script to Deploy Vuln App

# Firewall/nginx inside the app container was blocking port 9231; drop those installs.

# Change permissions for Assets
chmod -R 777 assets

# Installing NPM Dependencies
npm install --unsafe-perm
npm install -g gulp
npm install -g pm2@4.2.1
pm2 start app.js --no-daemon
