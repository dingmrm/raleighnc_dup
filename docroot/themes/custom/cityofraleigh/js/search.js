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

function setSearchInputToQuery(query){
  jQuery("#cor-search-input").val(query);
  return;
}

function generateDateRangeArray(range){
  //generate today's date
  var todayDate = new Date();
  range = parseInt(range);
  switch(range){
    case 86400: //last 24h or day
      var backDate = new Date();
      backDate.setDate(backDate.getDate() - 1);
      break;
    case 604800: //last 24h or day
      var backDate = new Date();
      backDate.setDate(backDate.getDate() - 7);
      break;
    case 2592000: //last 24h or day
      var backDate = new Date();
      backDate.setMonth(backDate.getMonth() - 1);
      break;
    case 31536000: //last 24h or day
      var backDate = new Date();
      backDate.setFullYear(backDate.getFullYear() - 1);
      break;
  }

  return ["Last Modified Date",backDate.toISOString(),todayDate.toISOString()];
}

function setSearchInputsToVars(){
  var modified = findGetParameter("modified");
  var filter = findGetParameter("filter");
  if(modified){
    document.getElementById("search-tools-modified").value = modified;
  }
  if(filter){
    document.getElementById("search-tools-type").value = filter;
  }

}

function querySearchCloud(query,pageNumber,resultsPerPage,modified,filter){
    jQuery("#cor-search-results").text("Loading...");
    console.log('fetching');

    setSearchInputToQuery(query);
    setSearchInputsToVars();

    pageNumber = parseInt(pageNumber);
    var returnData = {};
    var dataObject = {
        "query" : pageQuery,
        "filters" : {},
        "perPage" : resultsPerPage,
        "page" : pageNumber
    };

    if(modified > 0){
      dataObject.filters.date = generateDateRangeArray(modified);
    }
    if(filter != "all"){
      switch(filter){
        case "documents":
          dataObject.filters.Category = ["Documents"];
          break;
      }
    }

    //add filters if necessary

    var options = {
        method : "POST",
        headers: {
            "Authorization" : "Basic MTAwMDA1NDA6NmQ2YjEwYzNkMDNkNDc2YmJkMzcyYzdlOWJmMTdkNGE=",
            "Content-Type" : "application/json; charset=utf-8"
        },
        // contentType : "application/json; charset=utf-8",
        body: JSON.stringify(dataObject)
    };
    return fetch("https://api-us1.cludo.com/api/v3/10000540/10001333/search",options)
        .then(function(response){
            return response.json();
        }).then(function(data){
            // console.log(data);
            returnData = data;
            return returnData;
        });

}

function getDescriptionHTMLFromCludoHighlightArray(cludoHighlightArray){
    returnVal = cludoHighlightArray.join("...");
    return returnVal;
}

function renderSearchResultRow(rowData,pageNumber,resultsPerPage){
    pageNumber--;
    var fixedResultIndex = rowData.ResultIndex + (resultsPerPage * pageNumber);

  try {
    var titleValue = rowData.Fields.Title.Value;
  } catch (e) {
    try{
      var titleValue = rowData.Fields.fc_Title.Value
    }catch(e){
      titleValue = "No Title"
    }

  }

  debugger;
  try{
    var highlightArray = rowData.Fields.Description.Highlights;
  }catch(e){
    try{
      var highlightArray = rowData.Fields.fc_Content.Highlights;
    }catch(e){
      highlightArray = ['No Description'];
    }

  }
  try{
    var dateValue = rowData.Fields.LastUpdated.Value;
  }catch(e){
    dateValue = "";
  }
  

  resultURL = rowData.Fields.Url.Value;

    returnHTML = "";
    returnHTML += "<div data-cludo-search-result='" + titleValue + "' class='cor-search-result'>";
    returnHTML += "<div class='cor-search-result-text'>"
        returnHTML += "<div class='cor-search-result-row'>";
            returnHTML += "<span class='cor-search-result-number'>" + fixedResultIndex + ".</span>";
            debugger;
            returnHTML += "<a class='cor-search-result-title' href='" + resultURL + "'>" + titleValue + "</a>";
        returnHTML += "</div>";
        returnHTML += "<div class='cor-search-result-row'>";
            returnHTML += "<a class='cor-search-result-url' href='" + resultURL + "'>" + resultURL + "</a>";
            
        returnHTML += "</div>";
        returnHTML += "<div class='cor-search-result-row'>";
        returnHTML += "<span class='cor-search-result-date'>" + dateValue + "</span>";
        returnHTML += "</div>";
        returnHTML += "<div class='cor-search-result-row'>";
            returnHTML += "<div class='cor-search-result-description'>";
                returnHTML += getDescriptionHTMLFromCludoHighlightArray(highlightArray);
            returnHTML += "</div>";
        returnHTML += "</div>";
        returnHTML += "</div>";
        returnHTML += "</div>";
    return returnHTML;
}

function renderSearchResultsFromData(data,pageNumber,resultsPerPage){

    var returnHTML = "";
    if(data.Banners.length > 0){
        //render the banners
        data.Banners.forEach(function(bannerData){
            returnHTML += "<div class='cor-search-results-banners'>";
            returnHTML += bannerData.Banner;
            returnHTML += "</div>";
        });
    }
    //add the results total
    returnHTML = "<div class='cor-search-result-count'>About <strong>" + data.TotalDocument + "</strong> results.</div>";

    //add the results to the string
    data.TypedDocuments.forEach(function(result){
        returnHTML += renderSearchResultRow(result,pageNumber,resultsPerPage);
    });

    return returnHTML;
}

function adjustPagination(action,query,resultsPerPage,documentCount,currentPage,modified,filter){
  //get number of pages needed
  // debugger;
  pageLimit = 8
  pageTotal = documentCount /  resultsPerPage;
  pageTotal = Math.ceil(pageTotal);
  if(pageTotal >= pageLimit){
    pageTotal = pageLimit //we're gonna limit ourselves to 8 pages.
  }

  liItemArray = [];

  for(n=1;n<=pageLimit;n++){
    targetString = "#cor-search-pager-" + n;
    liItemArray.push(jQuery(targetString));
  }

  for(x=1;x<=pageLimit;x++){
    //adjust the li items as needed
    arrayInt = x-1;

    if(x==currentPage){
      jQuery(liItemArray[arrayInt]).addClass("is-active");
    }

    if(pageTotal>0){
      pageTotal--;
      urlString = "site-search?action=" + action + "&query=" + query + "&modified=" + modified + "&filter=" + filter + "&pageNumber=" + x;
      // urlString = encodeURIComponent(urlString);
      jQuery(liItemArray[arrayInt]).children('a').first().attr('href',urlString);
    }else{
      jQuery(liItemArray[arrayInt]).hide();
    }
  }
  pageTotal = documentCount /  resultsPerPage;
  if(pageTotal < 8){
    //get number of pagers to delete
    var numToDelete = 8 - pageTotal;
    var choppingBlock = 8;
    while(numToDelete > 0){
      var delTargetString = "#cor-search-pager-" + choppingBlock;
      jQuery(delTargetString).remove();
      choppingBlock--;
      numToDelete--;
    }
  }
  //set up the array if items for the li item array


}

var pageAction = findGetParameter("action");
var pageQuery = findGetParameter("query");
var pageNumber = findGetParameter("pageNumber");
var modifiedNumber = findGetParameter("modified");
var filterType = findGetParameter("filter");
if(!(pageNumber > 0)){
    pageNumber = 1;
}
var resultsPerPage = 15

//fixing the url encoding that's done by default https://stackoverflow.com/questions/42805990/use-20-instead-of-to-encode-spaces-when-submitting-a-form-using-get-method
//RESJ 27 Mar 2020

pageQuery = pageQuery.replace("+"," ");



document.addEventListener("DOMContentLoaded", function(){

    // querySearchCloud("test").then(function(documentsData){
    //     console.log(documentsData);
    //     resultsDiv = document.querySelector('#cor-search-results');
    //     resultsDiv.innerHTML += renderSearchResultsFromData(documentsData);
    // });
    if(pageAction = "search"){
        querySearchCloud(pageQuery,pageNumber,resultsPerPage,modifiedNumber,filterType).then(function(documentsData){
            console.log(documentsData);

            adjustPagination("search",pageQuery,resultsPerPage,documentsData.TotalDocument,pageNumber,modifiedNumber,filterType);
            resultsDiv = document.querySelector('#cor-search-results');
            resultsDiv.innerHTML = "";
            resultsDiv.innerHTML += renderSearchResultsFromData(documentsData,pageNumber,resultsPerPage);

            var bannerIDString = 

            resultsDiv.setAttribute("data-cludo-query",pageQuery);
            resultsDiv.setAttribute('data-cludo-query-id', documentsData.QueryId);
            resultsDiv.setAttribute("data-cludo-page",pageNumber);
            resultsDiv.setAttribute("data-cludo-total-results",documentsData.TotalDocument);
            resultsDiv.setAttribute("data-cludo-refferal-url",document.referrer);

        });
    }else{
        //present a "search something" info
    }

    jQuery("#search-tools-modified").change(function(){
      jQuery("#cor-site-search-form").submit();
    });
    jQuery("#search-tools-type").change(function(){
      jQuery("#cor-site-search-form").submit();
    })
});

function preSubmitVarGrab(){
  var dateModified = document.getElementById("search-tools-modified").value;
  var typeFilter = document.getElementById("search-tools-type").value;

  document.getElementById("cor-search-modified-input").value = dateModified;
  document.getElementById("cor-search-filter-input").value = typeFilter;

  return true;
}

