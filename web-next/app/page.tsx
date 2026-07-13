'use client'
import {useEffect,useMemo,useRef,useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {createPublicClient,createWalletClient,custom,http,parseAbi,parseUnits,formatUnits} from 'viem'
import {defineChain} from 'viem'

declare global{interface Window{ethereum?:any}}
const ritual=defineChain({id:1979,name:'Ritual Testnet',nativeCurrency:{name:'RITUAL',symbol:'RITUAL',decimals:18},rpcUrls:{default:{http:['https://rpc.ritualfoundation.org']}},blockExplorers:{default:{name:'Explorer',url:'https://explorer.ritualfoundation.org'}}})
const client=createPublicClient({chain:ritual,transport:http()})
const TOKEN='0xbF3DD4bC0900919dbBF7fc2e90fF3976B0Da3A1f' as `0x${string}`
const DATA=[
 {address:'0x48c045bF64b14Bd6A17D1292e6bE7b0D683aD305',name:'Reserve Mesh',short:'RESERVE',apy:3.9,risk:16,color:'#d9b86c',note:'liquidity reserve'},
 {address:'0xe927aD56B10EDb9129965DB3aE84C37Ee0f72859',name:'Credit Current',short:'CREDIT',apy:6.8,risk:42,color:'#8f7cff',note:'agent credit market'},
 {address:'0x664d1fF15b191BB67dc84C5F7a5094DfAe2eA07E',name:'Compute Stream',short:'COMPUTE',apy:10.4,risk:71,color:'#54d6ad',note:'compute revenue'},
] as const
const tokenAbi=parseAbi(['function balanceOf(address) view returns (uint256)','function mint(address,uint256)','function approve(address,uint256) returns (bool)'])
const vaultAbi=parseAbi(['function getAPY() view returns (uint256)','function deposit(uint256)','function balanceOf(address) view returns (uint256)'])
const sleep=(n:number)=>new Promise(r=>setTimeout(r,n))
function TinyIcon({children}:{children:React.ReactNode}){return <span className="tinyIcon">{children}</span>}
function WeaveField(){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{const canvas=ref.current;if(!canvas)return;const ctx=canvas.getContext('2d')!;let raf=0,t=0,mx=.44,my=.5;const colors=['#d9b86c','#f1ddae','#8f7cff','#54d6ad'];
  function resize(){const d=Math.min(devicePixelRatio,2);canvas!.width=innerWidth*d;canvas!.height=innerHeight*d;canvas!.style.width=innerWidth+'px';canvas!.style.height=innerHeight+'px';ctx.setTransform(d,0,0,d,0,0)}
  function move(e:PointerEvent){mx=e.clientX/innerWidth;my=e.clientY/innerHeight}
  function draw(){t+=.006;ctx.clearRect(0,0,innerWidth,innerHeight);const left=72,top=58,w=Math.max(500,innerWidth-412),h=innerHeight-top;ctx.save();ctx.beginPath();ctx.rect(left,top,w,h);ctx.clip();
   ctx.globalCompositeOperation='lighter';for(let n=0;n<24;n++){const lane=(n+.5)/24,base=top+lane*h;ctx.beginPath();for(let x=left;x<=left+w+12;x+=10){const proximity=Math.exp(-Math.pow((x/innerWidth-mx)*4,2));const y=base+Math.sin(x*.007+t*7+n*.51)*14+Math.sin(x*.0018-t*4+n)*22+proximity*Math.sin(n*.9+t*12)*(my-.5)*120;if(x===left)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.strokeStyle=colors[n%colors.length]+(n%4===0?'b8':'4d');ctx.lineWidth=n%4===0?2.8:1.15;ctx.shadowColor=colors[n%colors.length];ctx.shadowBlur=n%4===0?13:4;ctx.stroke()}
   ctx.shadowBlur=0;for(let n=0;n<12;n++){const p=(t*(.3+n*.018)+n*.093)%1,x=left+p*w,lane=(n*3%23+.5)/24,y=top+lane*h+Math.sin(x*.007+t*7+n*1.29)*14+Math.sin(x*.0018-t*4+n*3)*22;ctx.beginPath();ctx.arc(x,y,n%3===0?4.5:2.5,0,Math.PI*2);ctx.fillStyle=colors[n%4];ctx.shadowColor=colors[n%4];ctx.shadowBlur=22;ctx.fill()}ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0;ctx.restore();raf=requestAnimationFrame(draw)}
  resize();addEventListener('resize',resize);addEventListener('pointermove',move);draw();return()=>{cancelAnimationFrame(raf);removeEventListener('resize',resize);removeEventListener('pointermove',move)}},[])
 return <canvas ref={ref} className="weaveField" aria-hidden="true"/>
}
export default function Home(){
 const [risk,setRisk]=useState(42),[selected,setSelected]=useState(1),[account,setAccount]=useState<`0x${string}`|null>(null),[block,setBlock]=useState<bigint|null>(null),[balance,setBalance]=useState<bigint>(0n),[status,setStatus]=useState('Policy ready'),[working,setWorking]=useState(false),[copied,setCopied]=useState(''),[pulse,setPulse]=useState({x:50,y:50})
 const shell=useRef<HTMLElement>(null)
 const thesis=useMemo(()=>[
  'Preserve runway first. Reserve Mesh stays liquid and inside the mandate.',
  'Credit Current is the clean middle path: more return without compute-market exposure.',
  'Compute Stream fits an exploratory treasury willing to price execution demand.',
 ][selected],[selected])
 useEffect(()=>{const pick=risk<28?0:risk<58?1:2;setSelected(pick)},[risk])
 useEffect(()=>{let alive=true;async function sync(){try{const b=await client.getBlockNumber();if(alive)setBlock(b);if(account){const n=await client.readContract({address:TOKEN,abi:tokenAbi,functionName:'balanceOf',args:[account]});if(alive)setBalance(n)}}catch{}}sync();const t=setInterval(sync,5000);return()=>{alive=false;clearInterval(t)}},[account])
 async function connect(){if(!window.ethereum){setStatus('Install a browser wallet');return}try{await window.ethereum.request({method:'wallet_switchEthereumChain',params:[{chainId:'0x7bb'}]}).catch(async(e:any)=>{if(e.code===4902)await window.ethereum.request({method:'wallet_addEthereumChain',params:[{chainId:'0x7bb',chainName:'Ritual Testnet',rpcUrls:['https://rpc.ritualfoundation.org'],nativeCurrency:{name:'RITUAL',symbol:'RITUAL',decimals:18},blockExplorerUrls:['https://explorer.ritualfoundation.org']}]});else throw e});const [a]=await window.ethereum.request({method:'eth_requestAccounts'});setAccount(a);setStatus('Wallet linked')}catch(e:any){setStatus(e.shortMessage||e.message||'Connection cancelled')}}
 async function execute(){if(!account){await connect();return}if(!window.ethereum)return;setWorking(true);try{const wallet=createWalletClient({chain:ritual,transport:custom(window.ethereum),account});let amount=balance;if(amount===0n){setStatus('Minting test mUSD');const h=await wallet.writeContract({address:TOKEN,abi:tokenAbi,functionName:'mint',args:[account,parseUnits('1000',6)]});await client.waitForTransactionReceipt({hash:h});amount=parseUnits('1000',6);setBalance(amount)}setStatus(`Opening route to ${DATA[selected].name}`);const a=await wallet.writeContract({address:TOKEN,abi:tokenAbi,functionName:'approve',args:[DATA[selected].address as `0x${string}`,amount]});await client.waitForTransactionReceipt({hash:a});setStatus('Capital in motion');const d=await wallet.writeContract({address:DATA[selected].address as `0x${string}`,abi:vaultAbi,functionName:'deposit',args:[amount]});await client.waitForTransactionReceipt({hash:d});setBalance(0n);setStatus('Allocation settled ✓')}catch(e:any){setStatus(e.shortMessage||e.message||'Transaction failed')}finally{setWorking(false)}}
 function copy(text:string,key:string){navigator.clipboard.writeText(text);setCopied(key);setTimeout(()=>setCopied(''),900)}
 return <main ref={shell} className="app" onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();setPulse({x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100})}} style={{'--px':pulse.x+'%','--py':pulse.y+'%'} as any}>
  <WeaveField/><div className="grain"/><div className="ripple"/><header>
   <button className="mark" onClick={()=>setStatus('Treasury Loom · policy-bound capital')}><i/><span>TL</span></button>
   <div className="crumb"><b>Treasury Loom</b><span>/</span><em>Mandate 01</em></div>
   <div className="chain"><i/>Ritual <span>{block?`#${block.toLocaleString()}`:'syncing'}</span></div>
   <button className="wallet" onClick={connect}>{account?`${account.slice(0,5)}…${account.slice(-4)}`:'Connect wallet'}<kbd>W</kbd></button>
  </header>
  <aside className="rail">
   <button className="active"><TinyIcon>⌁</TinyIcon><span>Capital</span></button><button><TinyIcon>≋</TinyIcon><span>Activity</span></button><button><TinyIcon>◇</TinyIcon><span>Policy</span></button>
   <div className="railBottom"><button><TinyIcon>?</TinyIcon><span>Guide</span></button></div>
  </aside>
  <section className="studio">
   <div className="studioHead"><div><span className="eyebrow">LIVE ALLOCATION STUDIO</span><h1>Shape where<br/>capital <i>flows.</i></h1></div><div className="available"><span>AVAILABLE</span><b>{Number(formatUnits(balance,6)).toLocaleString()}</b><small>test mUSD</small></div></div>
   <div className="loom" aria-label="Interactive strategy map">
    <svg className="routes" viewBox="0 0 900 440" preserveAspectRatio="none">
     <defs><filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
     {DATA.map((d,i)=>{const ys=[75,220,365];return <g key={d.name}><path className="routeGhost" d={`M260 220 C 430 220, 430 ${ys[i]}, 650 ${ys[i]}`}/><motion.path key={`${selected}-${i}`} className="routeLive" d={`M260 220 C 430 220, 430 ${ys[i]}, 650 ${ys[i]}`} stroke={d.color} initial={{pathLength:0,opacity:0}} animate={{pathLength:i===selected?1:.08,opacity:i===selected?1:.14}} transition={{duration:.7,ease:'easeOut'}} filter={i===selected?'url(#glow)':''}/></g>})}
    </svg>
    <motion.button className="sourceNode" whileHover={{scale:1.03}} whileTap={{scale:.97}} onClick={()=>setStatus('Treasury state refreshed')}><span>TREASURY</span><b>{balance?Number(formatUnits(balance,6)).toLocaleString():'1,000'}</b><small>mUSD</small><i/></motion.button>
    <div className="targets">{DATA.map((d,i)=><motion.button key={d.name} className={`strategy ${selected===i?'chosen':''}`} style={{'--accent':d.color} as React.CSSProperties} onClick={()=>{setSelected(i);setRisk(d.risk)}} whileHover={{x:-8}} layout>
      <span className="signal" style={{background:d.color}}/><div><small>{d.short}</small><b>{d.name}</b><em>{d.note}</em></div><strong>{d.apy.toFixed(1)}<small>%</small></strong><i className="arrow">↗</i>
    </motion.button>)}</div>
    <div className="flowLabel"><span style={{background:DATA[selected].color}}/>POLICY ROUTE · {DATA[selected].short}</div>
   </div>
  </section>
  <aside className="inspector">
   <div className="inspectHead"><span>MANDATE</span><button onClick={()=>setStatus('New mandate ready')}>•••</button></div>
   <section className="risk"><div><span>Risk appetite</span><b>{risk}<small>/100</small></b></div><input aria-label="Risk appetite" type="range" min="0" max="100" value={risk} onChange={e=>setRisk(+e.target.value)} style={{'--risk':risk+'%'} as any}/><footer><span>Preserve</span><span>Explore</span></footer></section>
   <section className="rule"><span>OPERATING RULE</span><textarea defaultValue="Keep enough runway liquid. Prefer verifiable revenue. Avoid exposure beyond the selected risk ceiling."/><small>Stored locally · editable</small></section>
   <section className="reason"><span>POLICY READ</span><AnimatePresence mode="wait"><motion.p key={thesis} initial={{opacity:0,y:7,filter:'blur(5px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={{opacity:0,y:-5}}>{thesis}</motion.p></AnimatePresence><div className="confidence"><i style={{width:`${[96,89,92][selected]}%`,background:DATA[selected].color}}/><span>{[96,89,92][selected]}% fit</span></div></section>
   <section className="contract"><span>CONTRACT</span><button onClick={()=>copy(DATA[selected].address,DATA[selected].name)}><code>{DATA[selected].address.slice(0,10)}…{DATA[selected].address.slice(-7)}</code><em>{copied===DATA[selected].name?'Copied ✓':'Copy'}</em></button></section>
   <div className="action"><div className={`status ${working?'working':''}`}><i/>{status}</div><motion.button onClick={execute} disabled={working} whileHover={{y:-2}} whileTap={{scale:.985}}>{working?'Working…':account?'Execute route':'Connect to execute'}<span>→</span></motion.button></div>
  </aside>
 </main>
}
