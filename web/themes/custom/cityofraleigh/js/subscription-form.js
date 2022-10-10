/**
 * This code has been retired by nicole.benes@raleighnc.gov for october spring 2022
 * New v2 api call is in _cityofraleigh_govdelivery_topic_code_lookup() in cityofraleigh.theme
 */
var topicID = jQuery("#topic_id").val();
if(topicID == null){
	console.log("no topic id");
}else{
	console.log(topicID);
	if(topicID.startsWith("NCRALEIGH_")){
		topicID = topicID.replace('NCRALEIGH_','');
	}
	//get the xml
	jQuery.ajax({
		url: "https://directory.raleighnc.gov/topic_name.php?topicID=NCRALEIGH_" + topicID,
		success: function(data){
			console.log(data);
			var topic_name_html = jQuery("#topic_name").html();
			console.log(topic_name_html);
			if(topic_name_html){
				//do nothing, there's already data in there
				//at some point, we'll remove this and force the api data
			}else{
				jQuery("#topic_name").html(data);
			}
		}
	});

}
