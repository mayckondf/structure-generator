export const reactNativeComponent = `import { S } from './[foldername].styles'
import { [foldername-formatted]Props } from './[foldername].types'

export const [foldername-formatted]: React.FC<[foldername-formatted]Props> = () => {
  return <S.Container />
}
`;