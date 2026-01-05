import React, { ReactNode } from 'react'

const SharedLayout = ({children}: {children: ReactNode}) => {
  return (
    <div>               
        {children}
    </div>
  )
}

export default SharedLayout;