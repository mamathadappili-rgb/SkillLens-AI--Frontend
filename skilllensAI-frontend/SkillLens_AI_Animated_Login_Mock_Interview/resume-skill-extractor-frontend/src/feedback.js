import { roleName } from './analyzer.js';

// Key points for the three technical questions of each role (same order as questions.js).
// "a|b" means either word counts. Words are matched from their beginning.
const KEYS = {
  'Frontend Developer': ['props,state,parent,change|update,read-only|immutable', 'media quer,flex,grid,relative|percent|rem,mobile', 'promise,async,await,callback,event loop'],
  'Full Stack Developer': ['form|submit,api|request,server|backend,database,response', 'http,get|post,resource,stateless,url|endpoint', 'token|jwt|session,cookie,hash,https,expir'],
  'Backend Developer': ['get,post,put,delete,resource', 'index,search|lookup,speed|fast,column,write|insert|storage', 'status,try|catch,log,message,middleware|valid'],
  'Java Developer': ['encapsulation,inheritance,polymorphism,abstraction', 'array,node|linked,access|index,insert,memory', 'inject,object|bean,container,coupl,test'],
  'Python Developer': ['mutable|change,immutable,list,tuple', 'function,wrap,modify|extend|add,@', 'route|url,request,json,get|post,framework|flask|django'],
  'Data Analyst': ['null|missing,drop|remove,mean|median|mode|fill,duplicate', 'inner,left,match,null,table', 'simple,chart|visual,business|impact,example|story'],
  'Data Scientist / ML Engineer': ['training,test|unseen,regulari,cross|valid,data', 'label,classification|regression,cluster,target|output', 'false positive,precision,recall,imbalance,cost'],
  'DevOps / Cloud Engineer': ['kernel,operating system|os,lightweight|fast,isolat,hypervisor', 'build,test,deploy,commit|code,monitor', 'cpu,memory,disk,log,process'],
  'Android Developer': ['create,start,resume,pause,destroy', 'thread,background,coroutine|async,main|ui,retrofit|library', 'database|room|sqlite,preference|datastore,file,secur'],
  'Mobile App Developer': ['state,change|update,rebuild|render,stateless,stateful', 'local,global,provider|redux|bloc,update,render', 'cache|local,sync,message|notify,retry,offline'],
  'QA / Test Engineer': ['condition,step,expected,scenario,detail', 'change|fix|new,existing|old,break,again|re-run,automat', 'step,expected,actual,screenshot|log,severity|priority'],
  'UI/UX Designer': ['interface|visual,experience,look,user,usability', 'usability,user,feedback,prototype,observe|task', 'contrast,keyboard,screen reader|alt,font|size,label'],
  'Cyber Security Analyst': ['same key|one key|single key,public,private,fast,exchange', 'query,input,parameter|prepared,validat,database', 'verify|confirm,log,password|reset,block|isolat,report'],
  'Embedded Systems Engineer': ['cpu|processor,memory,peripheral,chip,application', 'event|signal,isr|service routine,pause|stop|suspend,priority,polling', 'uart,spi,i2c,clock,wire,slave|master'],
  'VLSI Design Engineer': ['level,edge,clock,latch,flip', 'blocking,non-blocking,sequential,combinational,clock', 'before,after,clock,stable,violation'],
  'IoT Engineer': ['sensor|device,network,gateway,cloud,application', 'lightweight,publish,subscribe,broker,bandwidth|power', 'sensor,microcontroller|esp|arduino|raspberry,wifi|network,mqtt|http,cloud|server'],
  'Electronics Engineer (ECE)': ['current,voltage,base,gate,input impedance|input resistance', 'infinite,gain,input,output,bandwidth', 'twice|double|2,frequency,alias,nyquist,reconstruct'],
  'Automation Engineer': ['programmable|controller,input,output,program|logic,scan|cycle', 'plc,scada,hmi,monitor|supervis,operator', 'frequency,voltage,speed,motor,inverter'],
  'Electrical Engineer (EEE)': ['electromagnetic|induction,primary,secondary,flux,turns', 'starting current,high,protect,voltage,torque', 'fuse,mcb,relay,overload|short circuit|fault,reset|melt']
};

export function reviewAnswer(role, index, answer) {
  const text = answer.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean).length;
  if (!words) return { words, tips: ['No answer given. Try to say at least two or three sentences.'] };
  const tips = [];
  if (words < 25) tips.push('Your answer is short. Aim for 40 to 100 words.');
  if (words > 180) tips.push('Your answer is long. Keep to the main points.');
  const keys = index >= 2 ? KEYS[roleName(role)]?.[index - 2].split(',') : null;
  let covered = null;
  if (keys) {
    const found = k => k.split('|').some(w => new RegExp(`(^|[^a-z0-9-])${w}`).test(text));
    covered = `${keys.filter(found).length} of ${keys.length} key words mentioned`;
    const missing = keys.filter(k => !found(k)).map(k => k.split('|')[0]);
    if (missing.length) tips.push(`Think about including: ${missing.join(', ')}.`);
  } else if (!/example|project|built|developed|learned|worked|team|intern/.test(text)) {
    tips.push('Add a real example, such as a project or something you built.');
  }
  return { words, covered, tips: tips.length ? tips : ['Good length and content. Practise saying it clearly.'] };
}
