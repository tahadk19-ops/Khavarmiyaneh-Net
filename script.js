function startCheck(){


    let status = document.getElementById("status");
    let loader = document.getElementById("loader");
    let result = document.getElementById("result");


    loader.style.display="block";

    result.innerHTML="";

    status.innerHTML=
    "در حال بررسی اینترنت... 🔍";


    document.getElementById("github").innerHTML="⏳";
    document.getElementById("google").innerHTML="⏳";
    document.getElementById("wiki").innerHTML="⏳";



    fetch("/check")

    .then(response=>response.json())

    .then(data=>{


        loader.style.display="none";


        document.getElementById("github").innerHTML=
        data.sites.GitHub;


        document.getElementById("google").innerHTML=
        data.sites.Google;


        document.getElementById("wiki").innerHTML=
        data.sites.Wikipedia;



        result.innerHTML=data.message;



        status.innerHTML=
        "بررسی کامل شد ✅";



        saveHistory(data.message);



    })

    .catch(error=>{


        loader.style.display="none";


        result.innerHTML=
        "یه مشکلی پیش اومد 😅";


        status.innerHTML=
        "خطا در ارتباط با سرور";


    });



}




function saveHistory(text){


    let old =
    JSON.parse(localStorage.getItem("history")) || [];



    let time =
    new Date().toLocaleString("fa-IR");



    old.unshift(
        time+" - "+text
    );



    if(old.length>5){

        old.pop();

    }



    localStorage.setItem(
        "history",
        JSON.stringify(old)
    );



    showHistory();

}




function showHistory(){


    let list =
    document.getElementById("historyList");


    let data =
    JSON.parse(localStorage.getItem("history")) || [];



    list.innerHTML="";



    data.forEach(item=>{


        let li=document.createElement("li");

        li.innerHTML=item;


        list.appendChild(li);


    });



}



showHistory();
