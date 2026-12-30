---
title: "ReviewFirstReviewsCollectionProductListDetailed"
description: "Получить информацию о товарах в сборе отзывов"
---

# ReviewFirstReviewsCollectionProductListDetailed

<Badge type="tip" text="POST" /> `/v1/review/first-reviews-collection/product/list-detailed`

## Endpoint Overview

- **Category**：📌 ReviewAPIBeta
- **Method**：`POST`
- **Request URL**：`https://api-seller.ozon.ru/v1/review/first-reviews-collection/product/list-detailed`

::: details View Official Description (Russian)
> Вы можете оставить обратную связь по этому методу в [комментариях](https://dev.ozon.ru/community/2405-Novaia-gruppa-metodov-po-rabote-s-kampaniei-Sbor-pervykh-otzyvov/) к обсуждению в сообществе разработчиков Ozon for dev.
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
  "last_id": 0,
  "limit": 1,
  "status": "ACTIVE"
}
```

## Responses

### HTTP 200 - Информация о товарах

```json
{
  "has_next": true,
  "items": [
    {
      "actions": [
        "UPDATE_TARGET",
        "STOP_COLLECTING"
      ],
      "activated_count": 2,
      "activation_at": "2026-11-03T03:00:00Z",
      "is_available": true,
      "sku": 179737222,
      "status": "ACTIVE",
      "target": 3
    }
  ],
  "last_id": 179737222
}
```

### HTTP 400 - Неверный параметр

::: details View Schema Definition
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

### HTTP 403 - Доступ запрещён

::: details View Schema Definition
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

### HTTP 404 - Ответ не найден

::: details View Schema Definition
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

### HTTP 409 - Конфликт запроса

::: details View Schema Definition
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

### HTTP 500 - Внутренняя ошибка сервера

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
curl -X POST "https://api-seller.ozon.ru/v1/review/first-reviews-collection/product/list-detailed" \
  -H "Client-Id: YOUR_CLIENT_ID" \
  -H "Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```python [Python]
import requests

url = "https://api-seller.ozon.ru/v1/review/first-reviews-collection/product/list-detailed"
headers = {
    "Client-Id": "YOUR_CLIENT_ID",
    "Api-Key": "YOUR_API_KEY",
    "Content-Type": "application/json"
}

response = requests.post(url, headers=headers, json={})
print(response.status_code, response.json())
```

```javascript [Node.js]
const response = await fetch("https://api-seller.ozon.ru/v1/review/first-reviews-collection/product/list-detailed", {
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
