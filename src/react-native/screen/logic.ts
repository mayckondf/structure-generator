export const reactNativeScreenLogic = `import { useRoute } from '@react-navigation/native'

import { [foldername-formatted]RouteParams } from './[foldername].types'

export const use[foldername-formatted]Screen = () => {
  const {} = useRoute<[foldername-formatted]RouteParams>()

  return {}
}
`;