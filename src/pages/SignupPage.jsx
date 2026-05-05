import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function SignupPage() {
  const navigate = useNavigate()
  const [name,    setName]    = useState('')
  const [email,   setEmail]   = useState('')
  const [pass,    setPass]    = useState('')
  const [show,    setShow]    = useState(false)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const [ok,      setOk]      = useState(false)

  const doSignup = async () => {
    if (!name || !email || !pass) { setError('Please fill in all fields'); return }
    if (pass.length < 6) { setError('Password must be at least 6 characters'); return }
    setLoading(true); setError('')
    try {
      const res = await axios.post(`${API}/auth/signup`, { name, email, password: pass })
      localStorage.setItem('eagle-token', res.data.token)
      localStorage.setItem('eagle-user',  JSON.stringify(res.data.user))
      setOk(true)
      setTimeout(() => navigate('/dashboard'), 1400)
    } catch (e) {
      setError(e.response?.data?.message || 'Signup failed. Try again.')
      setLoading(false)
    }
  }

  const inp = { width:'100%',background:'rgba(255,255,255,.92)',border:'none',borderRadius:'8px',padding:'13px 16px',fontSize:'14px',color:'#1a1230',fontFamily:"'DM Sans',sans-serif",outline:'none',display:'block' }

  return (
    <div style={{ position:'fixed',inset:0,width:'100vw',height:'100vh',fontFamily:"'DM Sans',sans-serif",overflow:'hidden',animation:'pageIn .5s ease both',background:'linear-gradient(135deg,#0D0520 0%,#1A0A3C 35%,#2D1060 60%,#1A0A3C 100%)' }}>
      <div style={{ position:'absolute',top:'-10%',right:'-5%',width:'500px',height:'500px',borderRadius:'50%',background:'radial-gradient(circle,rgba(139,92,246,.25) 0%,transparent 70%)',animation:'blobPulse 8s ease-in-out infinite',pointerEvents:'none' }}/>
      {Array.from({length:14}).map((_,i)=>(
        <div key={i} style={{ position:'absolute',bottom:'-8px',left:`${(i/14)*100}%`,width:`${(i%3)+2}px`,height:`${(i%3)+2}px`,borderRadius:'50%',background:`rgba(196,181,253,${0.15+(i%5)*0.08})`,animation:`drift ${12+(i%6)*2}s ${i%8}s infinite linear`,pointerEvents:'none' }}/>
      ))}
      <div style={{ position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',padding:'20px' }}>
        <div style={{ width:'100%',maxWidth:'420px' }}>
          {ok ? (
            <div style={{ display:'flex',flexDirection:'column',alignItems:'center',gap:16,textAlign:'center' }}>
              <div style={{ fontSize:64 }}>🦅</div>
              <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:30,fontWeight:600,color:'white' }}>You're in!</div>
              <div style={{ fontSize:14,color:'rgba(196,181,253,.7)' }}>Setting up your dashboard…</div>
              <div style={{ width:36,height:36,border:'3px solid rgba(139,92,246,.3)',borderTopColor:'#8B5CF6',borderRadius:'50%',animation:'spin .8s linear infinite',marginTop:8 }}/>
            </div>
          ) : (
            <>
              <div style={{ textAlign:'center',marginBottom:'28px' }}>
                <div style={{ display:'flex',alignItems:'center',justifyContent:'center',gap:10,marginBottom:'16px' }}>
                  <div style={{ width:44,height:44,borderRadius:'50%',background:'linear-gradient(135deg,#8B5CF6,#C4B5FD)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22 }}>🦅</div>
                  <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:26,fontWeight:600,letterSpacing:'.15em',color:'white' }}>EAGLE</span>
                </div>
                <h1 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(26px,3vw,34px)',fontWeight:600,color:'white',marginBottom:'8px' }}>Create Account</h1>
                <p style={{ fontSize:'13px',color:'rgba(196,181,253,.6)' }}>Start your productivity journey today.</p>
              </div>
              {error && <div style={{ background:'rgba(239,68,68,.15)',border:'1px solid rgba(239,68,68,.4)',borderRadius:'8px',padding:'10px 14px',marginBottom:'16px',color:'#fca5a5',fontSize:'13px' }}>{error}</div>}
              <div style={{ marginBottom:'14px' }}>
                <label style={{ display:'block',fontSize:'12px',fontWeight:600,color:'rgba(196,181,253,.75)',letterSpacing:'.08em',marginBottom:'7px' }}>FULL NAME</label>
                <input value={name} onChange={e=>setName(e.target.value)} placeholder="Alex Johnson" style={inp}
                  onFocus={e=>e.target.style.boxShadow='0 0 0 3px rgba(139,92,246,.5)'} onBlur={e=>e.target.style.boxShadow='none'}/>
              </div>
              <div style={{ marginBottom:'14px' }}>
                <label style={{ display:'block',fontSize:'12px',fontWeight:600,color:'rgba(196,181,253,.75)',letterSpacing:'.08em',marginBottom:'7px' }}>EMAIL</label>
                <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" style={inp}
                  onFocus={e=>e.target.style.boxShadow='0 0 0 3px rgba(139,92,246,.5)'} onBlur={e=>e.target.style.boxShadow='none'}/>
              </div>
              <div style={{ marginBottom:'22px' }}>
                <label style={{ display:'block',fontSize:'12px',fontWeight:600,color:'rgba(196,181,253,.75)',letterSpacing:'.08em',marginBottom:'7px' }}>PASSWORD</label>
                <div style={{ position:'relative' }}>
                  <input type={show?'text':'password'} value={pass} onChange={e=>setPass(e.target.value)} placeholder="Min. 6 characters"
                    onKeyDown={e=>e.key==='Enter'&&doSignup()}
                    style={{ ...inp, padding:'13px 44px 13px 16px' }}
                    onFocus={e=>e.target.style.boxShadow='0 0 0 3px rgba(139,92,246,.5)'} onBlur={e=>e.target.style.boxShadow='none'}/>
                  <button onClick={()=>setShow(p=>!p)} style={{ position:'absolute',right:13,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',fontSize:15,color:'rgba(80,60,100,.5)',padding:0 }}>{show?'🙈':'👁'}</button>
                </div>
              </div>
              <button onClick={doSignup} disabled={loading}
                style={{ width:'100%',background:'white',color:'#1a1230',border:'none',borderRadius:'8px',padding:'14px',fontSize:'15px',fontWeight:700,fontFamily:"'DM Sans',sans-serif",cursor:'pointer',transition:'all .2s',boxShadow:'0 4px 16px rgba(0,0,0,.2)',marginBottom:'18px' }}
                onMouseEnter={e=>{e.currentTarget.style.background='#f0ebff';e.currentTarget.style.transform='translateY(-1px)'}}
                onMouseLeave={e=>{e.currentTarget.style.background='white';e.currentTarget.style.transform=''}}>
                {loading?<span style={{ display:'inline-flex',alignItems:'center',justifyContent:'center',gap:6 }}><span style={{ width:11,height:11,border:'2px solid #ccc',borderTopColor:'#8B5CF6',borderRadius:'50%',display:'inline-block',animation:'spin .8s linear infinite' }}/> Creating account...</span>:'Create Account 🦅'}
              </button>
              <div style={{ textAlign:'center',fontSize:'13px',color:'rgba(196,181,253,.55)' }}>
                Already have an account?{' '}<Link to="/login" style={{ color:'rgba(196,181,253,.9)',textDecoration:'underline',fontWeight:600 }}>Log in</Link>
              </div>
              <div style={{ textAlign:'center',marginTop:'12px' }}>
                <Link to="/" style={{ color:'rgba(196,181,253,.45)',fontSize:'12px',textDecoration:'underline' }}>← Back to home</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
