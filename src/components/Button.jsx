export default function Button({ href, variant = 'solid', className = '', children, ...props }) {
  const cls = `btn btn-${variant} ${className}`
  return href
    ? <a className={cls} href={href} {...props}>{children}</a>
    : <button type="button" className={cls} {...props}>{children}</button>
}
