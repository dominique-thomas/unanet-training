/**
 * Project: Unanet v.22.1.6 Training
 * Description: JavaScript for dynamically generating and displaying a certificate of completion.
 * Author: Dominique Thomas (github.com/dominique-thomas)
 * Usage: Publicly accessible for demonstration and educational reference. Viewing is permitted; reuse, modification, or redistribution requires prior written permission.
 */
//----------------------------------------
//          Variable declarations
//----------------------------------------
let date = new Date().toLocaleDateString("en-us", {year: "numeric", month: "short", day: "numeric"});
let data = {
    username: "",
  }

//----------------------------------------
//             Document init
//----------------------------------------
$(document).ready(function(){
   
    parseQuery();
    $("#currentDate").html(date);
    showUserName();       
});

//----------------------------------------
//          Function declaration
//----------------------------------------
function parseQuery(){
    var pairs = window.location.href.slice(window.location.href.indexOf("?") + 1).split(";");    
    for(var i=0; i< pairs.length; i++){
      var pair = pairs[i].split("=");      
      data[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1]) || "";
    }         
  }

  function showUserName(){

    const username = data.username;

        let input = $("<input>", {
            minlength: 2,
            maxlength: 20,
            style: "text-align: center",
            val: username
        });

        $("#username").append(input);
        input.focus();
  }
