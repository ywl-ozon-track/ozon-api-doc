---
title: "PostingAPI FbsPostingProductExemplarValidateV5"
description: "Валидация кодов маркировки"
---

# PostingAPI FbsPostingProductExemplarValidateV5

<Badge type="tip" text="POST" /> `/v5/fbs/posting/product/exemplar/validate`

## Endpoint Overview

- **Category**：📌 FBS&rFBSMarks
- **Method**：`POST`
- **Request URL**：`https://api-seller.ozon.ru/v5/fbs/posting/product/exemplar/validate`

::: details View Official Description (Russian)
> Метод для проверки кодов на соответствие требованиям системы «Честный ЗНАК» по количеству и составу символов, а также других маркировок.
> 
> Если у вас нет номера грузовой таможенной декларации (ГТД), вы можете его не указывать.
> 
:::

## Parameters

| Parameter | In | Required | Description |
| :--- | :--- | :--- | :--- |
| `Client-Id` | `header` | No | Unique Client ID from seller cabinet |
| `Api-Key` | `header` | No | API Key generated in seller cabinet |

## Request Body

Content-Type: `application/json`

```json
{
  "posting_number": "43210543-0123-4",
  "products": [
    {
      "exemplars": [
        {
          "gtd": "GTD-100500/2026/0215",
          "marks": [
            {
              "mark": "01046000123456789ABCDEF12345678",
              "mark_type": "DATA_MATRIX"
            },
            {
              "mark": "QR-9876543210ABCDEF1234567890",
              "mark_type": "QR_CODE"
            }
          ],
          "rnpt": "RNPT-100200300400500",
          "weight": 1500
        },
        {
          "gtd": "GTD-200300/2026/0301",
          "marks": [
            {
              "mark": "01046000987654321FEDCBA654321",
              "mark_type": "DATA_MATRIX"
            }
          ],
          "rnpt": "RNPT-999888777666555",
          "weight": 2200
        }
      ],
      "product_id": 123456789
    },
    {
      "exemplars": [
        {
          "gtd": "",
          "marks": [
            {
              "mark": "INVALID-MARK-1234567890",
              "mark_type": "UNKNOWN"
            }
          ],
          "rnpt": "",
          "weight": 0
        }
      ],
      "product_id": 987654321
    }
  ]
}
```

## Responses

### HTTP 200 - Результат валидации

```json
{
  "products": [
    {
      "error": "Продукт содержит невалидные экземпляры",
      "exemplars": [
        {
          "errors": [
            "Не указан вес экземпляра",
            "Отсутствует номер РНПТ"
          ],
          "gtd": "GTD-100500/2026/0215",
          "marks": [
            {
              "errors": [],
              "mark": "01046000123456789ABCDEF12345678",
              "mark_type": "DATA_MATRIX",
              "valid": true
            },
            {
              "errors": [
                "Недействительный формат маркировки"
              ],
              "mark": "INVALID-MARK-123",
              "mark_type": "UNKNOWN",
              "valid": false
            }
          ],
          "rnpt": "",
          "valid": false,
          "weight": 0
        },
        {
          "errors": [],
          "gtd": "GTD-200300/2026/0301",
          "marks": [
            {
              "errors": [],
              "mark": "01046000987654321FEDCBA654321",
              "mark_type": "DATA_MATRIX",
              "valid": true
            }
          ],
          "rnpt": "RNPT-999888777666555",
          "valid": true,
          "weight": 2200
        }
      ],
      "product_id": 123456789,
      "valid": false
    },
    {
      "error": "",
      "exemplars": [
        {
          "errors": [],
          "gtd": "GTD-300400/2026/0401",
          "marks": [
            {
              "errors": [],
              "mark": "QR-9876543210ABCDEF1234567890",
              "mark_type": "QR_CODE",
              "valid": true
            }
          ],
          "rnpt": "RNPT-555444333222111",
          "valid": true,
          "weight": 1500
        }
      ],
      "product_id": 987654321,
      "valid": true
    }
  ]
}
```

### HTTP default - Ошибка

::: details View Schema Definition
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

## Code Examples

::: code-group
```bash [cURL]
curl -X POST "https://api-seller.ozon.ru/v5/fbs/posting/product/exemplar/validate" \
  -H "Client-Id: YOUR_CLIENT_ID" \
  -H "Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```python [Python]
import requests

url = "https://api-seller.ozon.ru/v5/fbs/posting/product/exemplar/validate"
headers = {
    "Client-Id": "YOUR_CLIENT_ID",
    "Api-Key": "YOUR_API_KEY",
    "Content-Type": "application/json"
}

response = requests.post(url, headers=headers, json={})
print(response.status_code, response.json())
```

```javascript [Node.js]
const response = await fetch("https://api-seller.ozon.ru/v5/fbs/posting/product/exemplar/validate", {
  method: "POST",
  headers: {
    "Client-Id": "YOUR_CLIENT_ID",
    "Api-Key": "YOUR_API_KEY",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({})
});
const data = await response.json();
console.log(data);
```
:::
