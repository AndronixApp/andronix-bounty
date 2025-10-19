import React from 'react';

const H1: React.FC<React.ComponentProps<"h1">> = ({className, children, ...props}) => {
    return (
      <h1 className={`scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl ${className}`} {...props}>
        {children}
      </h1>
    )
  }

  const H2: React.FC<React.ComponentProps<"h2">> = ({className, children, ...props}) => {
    return (
      <h2 className={`scroll-m-20 text-3xl font-semibold tracking-tight first:mt-0 ${className}`} {...props}>
        {children}
      </h2>
    )
  }

  const H3: React.FC<React.ComponentProps<"h3">> = ({className, children, ...props}) => {
    return (
      <h3 className={`scroll-m-20 text-2xl font-semibold tracking-tight ${className}`} {...props}>
        {children}
      </h3>
    )
  }


  const H4: React.FC<React.ComponentProps<"h4">> = ({className, children, ...props}) => {
    return (
      <h4 className={`scroll-m-20 text-xl font-semibold tracking-tight ${className}`} {...props}>
        {children}
      </h4>
    )
  }


  const P: React.FC<React.ComponentProps<"p">> = ({className, children, ...props}) => {
    return (
      <p className={`leading-7 [&:not(:first-child)]:mt-6 ${className}`} {...props}>
       {children}
      </p>
    )
  }


  const Blockquote: React.FC<React.ComponentProps<"blockquote">> = ({className, children, ...props}) => {
    return (
      <blockquote className={`mt-6 border-l-2 pl-6 italic ${className}`} {...props}>
        {children}
      </blockquote>
    )
  }


  const InlineCode: React.FC<React.ComponentProps<"code">> = ({className, children, ...props}) => {
    return (
      <code className={`relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold ${className}`} {...props}>
        {children}
      </code>
    )
  }


  const Lead: React.FC<React.ComponentProps<"p">> = ({className, children, ...props}) => {
    return (
      <p className={`text-xl text-muted-foreground ${className}`} {...props}>
        {children}
      </p>
    )
  }


  const Large: React.FC<React.ComponentProps<"div">> = ({className, children, ...props}) => {
    return <div className={`text-lg font-semibold ${className}`} {...props}>{children}</div>
  }


  const Muted: React.FC<React.ComponentProps<"p">> = ({className, children, ...props}) => {
    return (
      <p className={`text-sm text-muted-foreground ${className}`} {...props}>{children}</p>
    )
  }

  export { H1, H2, H3, H4, P, Lead, Large, Muted, Blockquote, InlineCode}
