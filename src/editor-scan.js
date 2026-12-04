'use strict';
// Standalone display and inline math: dollar delimiters and one/two backslashes.
// The editor scan is conservative around fenced/indented code and inline code.
function delimiters(s,p,left,right){
  for(const n of [2,1]){
    const open='\\'.repeat(n)+left;
    if(s.startsWith(open,p))return [open,'\\'.repeat(n)+right];
  }
  return null;
}
function escaped(s,p){let n=0;while(p>0&&s[--p]==='\\')n++;return n%2!==0;}
function scan(text){
  const result=[],lines=text.split('\n'),offsets=[];
  let at=0;for(const line of lines){offsets.push(at);at+=line.length+1;}
  let fence=null, htmlComment=false;
  for(let n=0;n<lines.length;n++){
    const line=lines[n],offset=offsets[n];
    const f=/^[ \t]*(?:>[ \t]*)*(?:[-+*][ \t]+|\d+[.)][ \t]+)?(\x60{3,}|~{3,})(.*)$/.exec(line);
    if(fence){if(f&&f[1][0]===fence[0]&&f[1].length>=fence.length&&!f[2].trim())fence=null;continue;}
    if(f){fence=f[1];continue;}
    if(htmlComment){if(line.includes('-->'))htmlComment=false;continue;}
    if(line.includes('<!--')){if(!line.includes('-->'))htmlComment=true;continue;}
    if(/^(?: {4}|\t)/.test(line))continue;
    const indent=/^ {0,3}/.exec(line)[0].length;
    const dollarBlock=line.startsWith('$',indent)&&line[indent+2]!=='
    if(d){
      const parts=[];
      let match=null;
      for(let k=n;k<lines.length;k++){
        const raw=k===n?line.slice(indent+d[0].length):lines[k];
        if(k!==n&&(!raw.trim()||/^\s*(?:\x60{3,}|~{3,}|<!--)/.test(raw)))break;
        const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
        if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)&&(!dollarBlock||trimmed[p-1]!=='
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      // Native Joplin-style dollar math: a single opening dollar, no
      // whitespace immediately inside, and no digit immediately after
      // the closing dollar. Escaped dollars and $ runs are not inline.
      if(line[p]==='
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
;
    const d=dollarBlock?['$','$']:delimiters(line,indent,'[',']');
    if(d){
      const parts=[];
      let match=null;
      for(let k=n;k<lines.length;k++){
        const raw=k===n?line.slice(indent+d[0].length):lines[k];
        if(k!==n&&(!raw.trim()||/^\s*(?:\x60{3,}|~{3,}|<!--)/.test(raw)))break;
        const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
        if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
;
    const d=dollarBlock?['$','$']:delimiters(line,indent,'[',']');
    if(d){
      const parts=[];
      let match=null;
      for(let k=n;k<lines.length;k++){
        const raw=k===n?line.slice(indent+d[0].length):lines[k];
        if(k!==n&&(!raw.trim()||/^\s*(?:\x60{3,}|~{3,}|<!--)/.test(raw)))break;
        const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
        if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
){
        let runEnd=p+1;
        while(line[runEnd]==='
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
;
    const d=dollarBlock?['$','$']:delimiters(line,indent,'[',']');
    if(d){
      const parts=[];
      let match=null;
      for(let k=n;k<lines.length;k++){
        const raw=k===n?line.slice(indent+d[0].length):lines[k];
        if(k!==n&&(!raw.trim()||/^\s*(?:\x60{3,}|~{3,}|<!--)/.test(raw)))break;
        const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
        if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
;
    const d=dollarBlock?['$','$']:delimiters(line,indent,'[',']');
    if(d){
      const parts=[];
      let match=null;
      for(let k=n;k<lines.length;k++){
        const raw=k===n?line.slice(indent+d[0].length):lines[k];
        if(k!==n&&(!raw.trim()||/^\s*(?:\x60{3,}|~{3,}|<!--)/.test(raw)))break;
        const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
        if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
)runEnd++;
        if(runEnd===p+1&&!escaped(line,p)&&p+1<line.length&&!/\s/.test(line[p+1])){
          for(let j=p+1;j<line.length;j++){
            if(line[j]!=='
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
;
    const d=dollarBlock?['$','$']:delimiters(line,indent,'[',']');
    if(d){
      const parts=[];
      let match=null;
      for(let k=n;k<lines.length;k++){
        const raw=k===n?line.slice(indent+d[0].length):lines[k];
        if(k!==n&&(!raw.trim()||/^\s*(?:\x60{3,}|~{3,}|<!--)/.test(raw)))break;
        const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
        if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
;
    const d=dollarBlock?['$','$']:delimiters(line,indent,'[',']');
    if(d){
      const parts=[];
      let match=null;
      for(let k=n;k<lines.length;k++){
        const raw=k===n?line.slice(indent+d[0].length):lines[k];
        if(k!==n&&(!raw.trim()||/^\s*(?:\x60{3,}|~{3,}|<!--)/.test(raw)))break;
        const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
        if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
||escaped(line,j))continue;
            if(line[j-1]==='
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
;
    const d=dollarBlock?['$','$']:delimiters(line,indent,'[',']');
    if(d){
      const parts=[];
      let match=null;
      for(let k=n;k<lines.length;k++){
        const raw=k===n?line.slice(indent+d[0].length):lines[k];
        if(k!==n&&(!raw.trim()||/^\s*(?:\x60{3,}|~{3,}|<!--)/.test(raw)))break;
        const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
        if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
;
    const d=dollarBlock?['$','$']:delimiters(line,indent,'[',']');
    if(d){
      const parts=[];
      let match=null;
      for(let k=n;k<lines.length;k++){
        const raw=k===n?line.slice(indent+d[0].length):lines[k];
        if(k!==n&&(!raw.trim()||/^\s*(?:\x60{3,}|~{3,}|<!--)/.test(raw)))break;
        const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
        if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
||line[j+1]==='
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
;
    const d=dollarBlock?['$','$']:delimiters(line,indent,'[',']');
    if(d){
      const parts=[];
      let match=null;
      for(let k=n;k<lines.length;k++){
        const raw=k===n?line.slice(indent+d[0].length):lines[k];
        if(k!==n&&(!raw.trim()||/^\s*(?:\x60{3,}|~{3,}|<!--)/.test(raw)))break;
        const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
        if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
;
    const d=dollarBlock?['$','$']:delimiters(line,indent,'[',']');
    if(d){
      const parts=[];
      let match=null;
      for(let k=n;k<lines.length;k++){
        const raw=k===n?line.slice(indent+d[0].length):lines[k];
        if(k!==n&&(!raw.trim()||/^\s*(?:\x60{3,}|~{3,}|<!--)/.test(raw)))break;
        const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
        if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
||/\s/.test(line[j-1])||/[0-9]/.test(line[j+1]||''))break;
            const tex=line.slice(p+1,j);
            if(tex.trim()){
              result.push({from:offset+p,to:offset+j+1,tex,display:false,edit:offset+p+1});
              runEnd=j+1;
            }
            break;
          }
        }
        p=runEnd;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
;
    const d=dollarBlock?['$','$']:delimiters(line,indent,'[',']');
    if(d){
      const parts=[];
      let match=null;
      for(let k=n;k<lines.length;k++){
        const raw=k===n?line.slice(indent+d[0].length):lines[k];
        if(k!==n&&(!raw.trim()||/^\s*(?:\x60{3,}|~{3,}|<!--)/.test(raw)))break;
        const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
        if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
;
    const d=dollarBlock?['$','$']:delimiters(line,indent,'[',']');
    if(d){
      const parts=[];
      let match=null;
      for(let k=n;k<lines.length;k++){
        const raw=k===n?line.slice(indent+d[0].length):lines[k];
        if(k!==n&&(!raw.trim()||/^\s*(?:\x60{3,}|~{3,}|<!--)/.test(raw)))break;
        const trimmed=raw.trimEnd(),p=trimmed.length-d[1].length;
        if(p>=0&&trimmed.endsWith(d[1])&&!escaped(trimmed,p)){
          parts.push(trimmed.slice(0,p));
          const tex=parts.join('\n').trim();
          if(tex)match={from:offset,to:offsets[k]+lines[k].length,tex,display:true,edit:offset+indent+d[0].length,endLine:k};
          break;
        }
        parts.push(raw);
      }
      if(match){result.push(match);n=match.endLine;continue;}
    }
    for(let p=0;p<line.length;){
      if(line[p]==='\x60'&&!escaped(line,p)){
        let e=p;while(line[e]==='\x60')e++;
        const width=e-p;
        let close=-1;
        for(let j=e;j<line.length;){
          if(line[j]!=='\x60'){j++;continue;}
          let q=j;while(line[q]==='\x60')q++;
          if(q-j===width){close=q;break;}j=q;
        }
        p=close<0?e:close;continue;
      }
      const a=delimiters(line,p,'(',')');
      if(a&&!escaped(line,p)){
        let found=false;
        for(let j=p+a[0].length;j+a[1].length<=line.length;j++){
          if(line.startsWith(a[1],j)&&!escaped(line,j)){
            const tex=line.slice(p+a[0].length,j).trim();
            if(tex)result.push({from:offset+p,to:offset+j+a[1].length,tex,display:false,edit:offset+p+a[0].length});
            p=j+a[1].length;found=true;break;
          }
        }
        if(found)continue;
      }
      p++;
    }
  }
  return result;
}
module.exports={scan};
