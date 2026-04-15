function DemoButton({ label, onClick, tone = 'default' }) {
  const className =
    tone === 'accent'
      ? 'demo-button demo-button-accent'
      : tone === 'outline'
        ? 'demo-button demo-button-outline'
        : 'demo-button'

  return (
    <button className={className} onClick={onClick}>
      {label}
    </button>
  )
}

export default DemoButton
