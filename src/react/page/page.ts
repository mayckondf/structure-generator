export const reactPage = `import { use[foldername-formatted]Page } from './[foldername].logic'
import { S } from './[foldername].styles'

export const [foldername-formatted]Page: React.FC = () => {
  const {} = use[foldername-formatted]Page()

  return <S.Container />
}
`;