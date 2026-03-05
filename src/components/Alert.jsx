function Alert() {
  return (
    <div id="alert-box" style={{ display:"none", background:"#fef9c3", border:"1px solid #fbbf24", padding:"12px 20px", borderRadius:"8px", position:"fixed", top:"80px", left:"50%", transform:"translateX(-50%)", zIndex:999 }}>
      ⚠️ Item already added to the cart
    </div>
  );
}

export default Alert;