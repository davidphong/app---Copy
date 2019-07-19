#!/bin/bash
inotifywait -m ~/vuln_web_app-master-c69a73421b305097261318c743470ef93116af3b/assets/ -e create -e moved_to |
while read path action file; do
	if [[ ${file} =~ .*png$ ]] || [[ ${file} =~ .*jpg$ ]]; then
		cp ${path}${file} ${path}thumbnails/
	fi
done
