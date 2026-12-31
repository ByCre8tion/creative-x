function t(){let e=1;try{frameElement&&(e=frameElement.getBoundingClientRect().width/innerWidth||1)}catch{}return Math.max(.12,Math.min(4,(devicePixelRatio||1)*e))}export{t as shown};
