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

/*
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
*/

/**
 * nicole.benes@raleighnc.gov re-writing display function
 * 
 * @param {*} directoryData 
 */
function renderEmployeesTable( directoryData ) {

	// Set up our string of HTML to return
	var html = '<table id="cor-directroy-table" class="c-directory-table">';

	// Loop through our results
	directoryData.forEach( function( entry ) {

		// Display a table row with our directory entry
		html += "<tr class='c-directory-table__row'>";
			html += "<td class='c-directory-table__cell-name-department'>";
				html += "<span translate='no' class='c-directory-table__cell-name'>" + entry.displayName + "</span><br>";
				html += "<span class='c-directory-table__cell-department'>" + entry.department + "</span>";
			html += "</td>";

			html += "<td class='c-directory-table__cell-tel'>";
				html += "<div class='c-info c-info--phone'><a href='tel:" + entry.phone + "'>" +  entry.phone + "</a></div>";
			html += "</td>";

			html += "<td class='c-directory-table__cell-email'>";
				html += "<div class='c-info c-info--email'><a href='mailto:" + entry.mail + "'>email</a></div>";
			html += "</td>";
		html += "</tr>";	
	});

	// Close the table
	html += '</table>';

	// Return our markup
	return html;
}

/**
 * nicole.benes@raleighnc.gov rewrite for on-pantheon directory
 * 
 * @param {*} firstName 
 * @param {*} lastName 
 * @param {*} department 
 */
function directorySearch( firstName, lastName, department ){

	// Add loading text to
	jQuery( '#cor-directory-results' ).text( 'Loading...' );

	// Set up an object to handle our query
	var query = {};

	// Add firstname parameter if needed
	if( firstName ) {
		query.firstname = firstName;
	}

	// Add lastname parameter if needed
	if( lastName ) {
		query.lastname = lastName;
	}

	// Add department parameter if needed
	if( department ) {
		query.department = department;
	}

	// Preform our get query 
	jQuery.get( '/directory/employees/external', query, function( data ) {

		// Empty out the response area
		jQuery("#cor-directory-results").empty();

		// Check if didn't get any results
		if( data.length == 0 ) {

			// Display that no results were found
			jQuery( '#cor-directory-results' ).text( 'No entries found.' );

		// We got results
		} else {

			// Output the results
			jQuery( '#cor-directory-results' ).html( renderEmployeesTable(data) );
		}
	});
}

/*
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
*/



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
//            console.log('dir search...');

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
