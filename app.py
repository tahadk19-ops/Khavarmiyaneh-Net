	
from flask import Flask, render_template, jsonify
import requests
from datetime import datetime
import os

app = Flask(__name__)



sites = {

    "GitHub": "https://github.com",

    "Google": "https://www.google.com",

    "Wikipedia": "https://www.wikipedia.org"

}



@app.route("/")
def home():

    return render_template("index.html")





@app.route("/check")
def check():


    results = {}



    for name,url in sites.items():


        try:

            response = requests.get(
                url,
                timeout=5
            )


            if response.status_code < 500:

                results[name]="✅"

            else:

                results[name]="❌"



        except:


            results[name]="❌"




    if results["GitHub"]=="✅" and results["Google"]=="✅":


        message = "نه داش، نت وصله 😎🌍"



    else:


        message = "زدنــــــــــــــــن 😭"



    return jsonify({

        "sites":results,

        "message":message,

        "time":datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    })

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 10000)),
        debug=False
    )




