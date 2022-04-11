jQuery(document).ready(function () {
  console.log("ready!");

  //get the date info
  var today = new Date();
  var dd = String(today.getDate()).padStart(2, '0');
  var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
  var yyyy = today.getFullYear();

  today = mm + '/' + dd + '/' + yyyy;
  today = yyyy + "-" + mm + "-" + dd;
  jQuery("#edit-start").val(today)

});
