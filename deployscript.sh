#!/bin/sh
# Script to Deploy Vuln App

# Set up firewall using ufw
apt-get update -y
apt-get install nginx -y
apt-get install ufw -y

ufw allow 'Nginx HTTP'
cp nginx.conf /etc/nginx/nginx.conf

# Change permissions for Assets
chmod -R 777 assets

# Installing NPM Dependencies
npm install
npm install -g gulp
npm install -g pm2
pm2 start app.js --no-daemon