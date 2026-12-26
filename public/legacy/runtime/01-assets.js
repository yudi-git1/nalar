(function(){
  window.nalarAsset = function(path){
    return new URL(String(path || '').replace(/^\/+/, ''), document.baseURI).toString();
  };
  document.querySelectorAll('img[data-asset]').forEach(function(img){
    img.src = window.nalarAsset(img.getAttribute('data-asset'));
    img.removeAttribute('data-asset');
  });
})();
