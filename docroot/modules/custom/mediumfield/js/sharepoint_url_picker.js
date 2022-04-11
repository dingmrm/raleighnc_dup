window.onload = function() {
	jQuery("#document-window-launcher").click(function(){
	  window.open("http://ptletctstapplv1/search.php");
	  window.addEventListener("message",handleMessageFromChild,false);
  });
}

function handleMessageFromChild(event){
	console.log('handling..');
	console.log(event.data);
	jQuery(".cor-spdf-documentLocation").val(event.data['url']);
	jQuery(".cor-spdf-documentName").val(event.data['name']);
}
