  jQuery(document).ready(
    function(){
      console.log('title run');
      var title = jQuery('.media__video').attr("title");
      console.log(title);
      jQuery(".media__video").find("iframe").attr("title",title)
    }
  )
