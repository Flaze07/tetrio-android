import { ReactElement, ReactNode } from "react"

export type Screen = {
  [key: string] : ReactNode | React.JSX.Element | ReactElement
}