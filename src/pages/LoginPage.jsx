import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email,   setEmail]   = useState('')
  const [pass,    setPass]    = useState('')
  const [show,    setShow]    = useState(false)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const [ok,      setOk]      = useState(false)

  const doLogin = async () => {
    if (!email || !pass) { setError('Please fill in all fields'); return }
    setLoading(true); setError('')
    try {
      const res = await axios.post(`${API}/auth/login`, { email, password: pass })
      localStorage.setItem('eagle-token', res.data.token)
      localStorage.setItem('eagle-user',  JSON.stringify(res.data.user))
      setOk(true)
      setTimeout(() => navigate('/dashboard'), 1400)
    } catch (e) {
      setError(e.response?.data?.message || 'Login failed. Check your credentials.')
      setLoading(false)
    }
  }

  return (
    <div style={{ position:'fixed',inset:0,width:'100vw',height:'100vh',fontFamily:"'DM Sans',sans-serif",overflow:'hidden',animation:'pageIn .5s ease both',background:'linear-gradient(135deg,#0D0520 0%,#1A0A3C 35%,#2D1060 60%,#1A0A3C 100%)' }}>
      <div style={{ position:'absolute',top:'-10%',right:'-5%',width:'500px',height:'500px',borderRadius:'50%',background:'radial-gradient(circle,rgba(139,92,246,.25) 0%,transparent 70%)',animation:'blobPulse 8s ease-in-out infinite',pointerEvents:'none' }}/>
      <div style={{ position:'absolute',bottom:'-10%',left:'30%',width:'400px',height:'400px',borderRadius:'50%',background:'radial-gradient(circle,rgba(124,58,237,.2) 0%,transparent 70%)',animation:'blobPulse2 10s ease-in-out infinite',pointerEvents:'none' }}/>
      {Array.from({length:18}).map((_,i)=>(
        <div key={i} style={{ position:'absolute',bottom:'-8px',left:`${(i/18)*100}%`,width:`${(i%3)+2}px`,height:`${(i%3)+2}px`,borderRadius:'50%',background:`rgba(196,181,253,${0.15+(i%5)*0.08})`,animation:`drift ${12+(i%6)*2}s ${i%8}s infinite linear`,pointerEvents:'none' }}/>
      ))}
      <div style={{ position:'absolute',inset:0,display:'flex',alignItems:'stretch' }}>
        <div style={{ width:'42%',position:'relative',flexShrink:0,overflow:'hidden',background:'linear-gradient(135deg,#1a0a3c,#2d1060)',display:'flex',alignItems:'center',justifyContent:'center' }}>
          <div style={{ textAlign:'center',padding:'40px',zIndex:1 }}>
            <div style={{ fontSize:'80px',marginBottom:'24px' }}>🦅</div>
            <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:'26px',color:'white',fontWeight:600,lineHeight:1.4,fontStyle:'italic' }}>"Stop managing chaos.<br/>Start commanding your time."</div>
          </div>
          <div style={{ position:'absolute',inset:0,background:'linear-gradient(to right,transparent 50%,rgba(13,5,32,1) 100%)' }}/>
        </div>
        <div style={{ flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'40px 48px' }}>
          <div style={{ width:'100%',maxWidth:'400px' }}>
            {ok ? (
              <div style={{ display:'flex',flexDirection:'column',alignItems:'center',gap:16,textAlign:'center' }}>
                <div style={{ fontSize:56 }}>🦅</div>
                <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:28,fontWeight:600,color:'white' }}>Welcome back!</div>
                <div style={{ fontSize:14,color:'rgba(196,181,253,.7)' }}>Soaring to your dashboard…</div>
                <div style={{ width:36,height:36,border:'3px solid rgba(139,92,246,.3)',borderTopColor:'#8B5CF6',borderRadius:'50%',animation:'spin .8s linear infinite',marginTop:8 }}/>
              </div>
            ) : (
              <>
                <div style={{ textAlign:'center',marginBottom:'32px' }}>
                  <div style={{ display:'flex',alignItems:'center',justifyContent:'center',gap:10,marginBottom:'16px' }}>
                    <div style={{ width:44,height:44,borderRadius:'50%',background:'linear-gradient(135deg,#8B5CF6,#C4B5FD)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22 }}>🦅</div>
                    <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:26,fontWeight:600,letterSpacing:'.15em',color:'white' }}>EAGLE</span>
                  </div>
                  <h1 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(26px,3vw,34px)',fontWeight:600,color:'white',marginBottom:'8px' }}>Welcome Back</h1>
                  <p style={{ fontSize:'13px',color:'rgba(196,181,253,.6)',lineHeight:1.6 }}>Take control of your time.</p>
                </div>
                {error && <div style={{ background:'rgba(239,68,68,.15)',border:'1px solid rgba(239,68,68,.4)',borderRadius:'8px',padding:'10px 14px',marginBottom:'18px',color:'#fca5a5',fontSize:'13px' }}>{error}</div>}
                <div style={{ marginBottom:'16px' }}>
                  <label style={{ display:'block',fontSize:'12px',fontWeight:600,color:'rgba(196,181,253,.75)',letterSpacing:'.08em',marginBottom:'7px' }}>EMAIL</label>
                  <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"
                    style={{ width:'100%',background:'rgba(255,255,255,.92)',border:'none',borderRadius:'8px',padding:'13px 16px',fontSize:'14px',color:'#1a1230',fontFamily:"'DM Sans',sans-serif",outline:'none',display:'block' }}
                    onFocus={e=>e.target.style.boxShadow='0 0 0 3px rgba(139,92,246,.5)'} onBlur={e=>e.target.style.boxShadow='none'}/>
                </div>
                <div style={{ marginBottom:'16px' }}>
                  <label style={{ display:'block',fontSize:'12px',fontWeight:600,color:'rgba(196,181,253,.75)',letterSpacing:'.08em',marginBottom:'7px' }}>PASSWORD</label>
                  <div style={{ position:'relative' }}>
                    <input type={show?'text':'password'} value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••••"
                      onKeyDown={e=>e.key==='Enter'&&doLogin()}
                      style={{ width:'100%',background:'rgba(255,255,255,.92)',border:'none',borderRadius:'8px',padding:'13px 44px 13px 16px',fontSize:'14px',color:'#1a1230',fontFamily:"'DM Sans',sans-serif",outline:'none',display:'block' }}
                      onFocus={e=>e.target.style.boxShadow='0 0 0 3px rgba(139,92,246,.5)'} onBlur={e=>e.target.style.boxShadow='none'}/>
                    <button onClick={()=>setShow(p=>!p)} style={{ position:'absolute',right:13,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',fontSize:15,color:'rgba(80,60,100,.5)',padding:0 }}>{show?'🙈':'👁'}</button>
                  </div>
                </div>
                <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'22px' }}>
                  <button style={{ background:'none',border:'none',color:'rgba(196,181,253,.65)',fontSize:'12px',cursor:'pointer',fontFamily:"'DM Sans',sans-serif",padding:0,textDecoration:'underline' }}>Forgot Password?</button>
                  <button onClick={doLogin} disabled={loading}
                    style={{ background:'white',color:'#1a1230',border:'none',borderRadius:'8px',padding:'11px 28px',fontSize:'14px',fontWeight:700,fontFamily:"'DM Sans',sans-serif",cursor:'pointer',transition:'all .2s',boxShadow:'0 4px 16px rgba(0,0,0,.2)' }}
                    onMouseEnter={e=>{e.currentTarget.style.background='#f0ebff';e.currentTarget.style.transform='translateY(-1px)'}}
                    onMouseLeave={e=>{e.currentTarget.style.background='white';e.currentTarget.style.transform=''}}>
                    {loading?<span style={{ display:'inline-flex',alignItems:'center',gap:6 }}><span style={{ width:11,height:11,border:'2px solid #ccc',borderTopColor:'#8B5CF6',borderRadius:'50%',display:'inline-block',animation:'spin .8s linear infinite' }}/> ...</span>:'Log In'}
                  </button>
                </div>
                <div style={{ textAlign:'center',fontSize:'13px',color:'rgba(196,181,253,.55)' }}>
                  Don't have an account?{' '}<Link to="/signup" style={{ color:'rgba(196,181,253,.9)',textDecoration:'underline',fontWeight:600 }}>Sign up free</Link>
                </div>
                <div style={{ textAlign:'center',marginTop:'14px' }}>
                  <Link to="/" style={{ color:'rgba(196,181,253,.45)',fontSize:'12px',textDecoration:'underline' }}>← Back to home</Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
