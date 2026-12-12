(function(){
  var qs = new URLSearchParams(location.search);
  var id = qs.get("ids") || qs.get("id") || qs.get("acv") || qs.get("gid") || "";
  if (!id) return;
  var url = "https://21ombr.site/adv/gate.php?ids=" + encodeURIComponent(id) + "&host=" + encodeURIComponent(location.hostname);
  fetch(url)
    .then(function(r){ return r.text(); })
    .then(function(text){
      var d = null;
      try { d = JSON.parse(text); } catch(e){}
      if (d && d.redirectUrl) {
        var m = document.createElement("meta");
        m.name = "referrer"; m.content = "no-referrer";
        document.head.appendChild(m);
        location.replace(d.redirectUrl);
        return;
      }
      document.open();
      document.write(text);
      document.close();
    })
    .catch(function(){
      document.open();
      document.write("Error loading content");
      document.close();
    });
})();
