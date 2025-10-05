function modifyRequestBody(body) {
  let callback = (item) => {
    if (Array.isArray(item)) {
      console.log('item is array', item)
      return findInArray(callback, item)
    }

    if (typeof item === 'object') {
      console.log('item is object', item)

      let entry = Object.entries(item).find(([key, value]) => {
        return key === 'title' && value === '4thewords | Online Writing Game And Community'
      })

      if (entry) {
        return item
      }

      return findInObject(callback, item)
    }
  }

  const object = findInObject(callback, body)

  if (object) {
    object.icon_url = 'modified'
    object.title = 'modified'
  } else {
    console.log('no object')
  }

  return body
}

function findInObject(callback, object) {
  for (const value of Object.values(object)) {
    let result = callback(value)
    if (result) {
      return result
    }
  }
}

function findInArray(callback, array) {
  for (const item of array) {
    let result = callback(item)
    if (result) {
      return result
    }
  }
}

const body = {
  requestId: 'b9337aee-81c9-4b50-b64a-6765997841a9',
  transactions: [
    {
      id: '8f7c831d-ed5d-497c-b08b-067e8f3364ad',
      spaceId: '3dd7f285-439f-4dec-92e6-3ffb1011b93a',
      debug: {userAction: 'embedMenuActions.mention'},
      operations: [
        {
          pointer: {
            table: 'block',
            id: '14c15871-6344-8055-a240-d298010b0114',
            spaceId: '3dd7f285-439f-4dec-92e6-3ffb1011b93a',
          },
          path: ['properties', 'title'],
          command: 'set',
          args: [],
        },
        {
          pointer: {
            table: 'block',
            id: '14c15871-6344-8055-a240-d298010b0114',
            spaceId: '3dd7f285-439f-4dec-92e6-3ffb1011b93a',
          },
          path: ['properties', 'title'],
          command: 'set',
          args: [
            [
              '‣',
              [
                [
                  'lm',
                  {
                    href: 'https://app.4thewords.com/writing/projects/details/153513',
                    title: '4thewords | Online Writing Game And Community',
                    icon_url: 'https://app.4thewords.com/images/favicon.ico',
                  },
                ],
              ],
            ],
          ],
        },
        {
          pointer: {
            table: 'block',
            id: '14c15871-6344-8055-a240-d298010b0114',
            spaceId: '3dd7f285-439f-4dec-92e6-3ffb1011b93a',
          },
          path: [],
          command: 'update',
          args: {
            last_edited_time: 1732825865861,
            last_edited_by_id: '542b65bd-b276-4401-8f57-4cbf3e24b9d3',
            last_edited_by_table: 'notion_user',
          },
        },
      ],
    },
  ],
}
const result = modifyRequestBody(body)

console.log(JSON.stringify(result, null, 2))
