function findGetParameter(parameterName) {
    var result = null,
        tmp = [];
    location.search
        .substr(1)
        .split("&")
        .forEach(function (item) {
          tmp = item.split("=");
          if (tmp[0] === parameterName) result = decodeURIComponent(tmp[1]);
        });
    return result;
}


function renderEmployeeTableRow(name,department,phone,email){
    var returnString = "";
    returnString += "<tr class='c-directory-table__row'>";
    returnString += "<td class='c-directory-table__cell-name-department'>" + "<span class='c-directory-table__cell-name'>" + name + "</span><br>"
    returnString += "<span class='c-directory-table__cell-department'>" + department + "</span>";
    returnString += "</td>"
    returnString += "<td class='c-directory-table__cell-tel'><div class='c-info c-info--phone'><a href='tel:" + phone + "'>" +  phone + "</a></div></td>";
    returnString += "<td class='c-directory-table__cell-email'><div class='c-info c-info--email'><a href='mailto:" + email + "'>email</a></div></td>";
    returnString += "</tr>";

    return returnString;
}

function renderEmployeesTable(directoryData){
    var returnString = "";
    returnString += '<table id="cor-directroy-table" class="c-directory-table">';

    directoryData.forEach(function(departmentData){
        // departmentData.
        console.log(departmentData);
        departmentData.employees.forEach(function(employee){
            console.log(employee);
            returnString += renderEmployeeTableRow(employee.displayName,employee.department,employee.businessPhones[0],employee.mail);
        });
    });

    returnString += "</table>";

    return returnString;
}

function directorySearch(firstName,lastName,department){

	jQuery("#cor-directory-results").text("Loading...");

    var queryArray = [];

    if(firstName){
        queryArray.push("firstName=" + firstName);
    }
    if(lastName){
        queryArray.push("lastName=" + lastName);
    }
    if(department){
        queryArray.push("department=" + department);
    }

    var queryString = "?";
    queryString += queryArray.join("&");

    fetch('https://directory.raleighnc.gov/api/search/external' + queryString)
        .then(function(response){
            return response.json();
        })
        .then(function(data){
        	jQuery("#cor-directory-results").empty();
            console.log(data);
            resultsDiv = document.querySelector('#cor-directory-results');
            resultsDiv.innerHTML = ""; //clearing in case of a repeat click
            resultsDiv.innerHTML += renderEmployeesTable(data);

            if(data.length == 0){
            	jQuery("#cor-directory-results").text("No entries found.")
            }
        });
}




document.addEventListener("DOMContentLoaded", function(){

	var getAction = findGetParameter("action");

	if(getAction == "search"){
		var getFirstName = findGetParameter("firstName");
		var getLastName = findGetParameter("lastName");
		var getDepartment = findGetParameter("department");

		if(getFirstName){
			document.querySelector("#staff-first-name-input").value = getFirstName;
		}
		if(getLastName){
			document.querySelector("#staff-last-name-input").value = getLastName;
		}
		if(getDepartment){
			document.querySelector("#staff-department-input").value = getDepartment;
		}

		directorySearch(getFirstName,getLastName,getDepartment);



	}

    if( document.querySelector("#staff-search-submit") !== null ) {
        document.querySelector("#staff-search-submit").onclick = function(){
            console.log('dir search...');

            var firstName = document.querySelector("#staff-first-name-input").value;
            var lastName = document.querySelector("#staff-last-name-input").value;
            var department = document.querySelector("#staff-department-input").value;

            var sendString =  "?action=search";
            if(firstName){
                sendString = sendString + "&firstName=" + firstName;
            }
            if(lastName){
                sendString = sendString + "&lastName=" + lastName;
            }
            if(department){
                sendString = sendString + "&department=" + department;
            }

            window.history.pushState({},document.title,"/directory" + sendString);

            // document.location.search += sendString;


            directorySearch(firstName,lastName,department);

        }
    }
    
    // Handler when the DOM is fully loaded
    // console.log('loaded');
    // fetch('http://mgadevappwv1:8000/api/search/external?firstName=Rickey')
    //     .then(function(response){
    //         return response.json();
    //     })
    //     .then(function(data){
    //         console.log(data);
    //         resultsDiv = document.querySelector('#cor-directory-results');
    //         resultsDiv.innerHTML += renderEmployeesTable(data);
    //     })
});
