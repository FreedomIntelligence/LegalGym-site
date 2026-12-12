/* Compatibility for cached old lab HTML: reload the current canonical page. */
(()=>{const url=new URL(location.href);url.searchParams.set('ui','20261129-replayfix1');if(!document.getElementById('replay-window-host'))location.replace(url.href);})();
