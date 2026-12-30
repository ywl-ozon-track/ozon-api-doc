---
title: "OrderAPI OrderCodeGet"
description: "Получить код выдачи заказа"
---

# OrderAPI OrderCodeGet

<Badge type="tip" text="POST" /> `/v1/order/code/get`

## Endpoint Overview

- **Category**：📋 Order Management
- **Method**：`POST`
- **Request URL**：`https://api-seller.ozon.ru/v1/order/code/get`

::: details View Official Description (Russian)
> Метод возвращает код выдачи заказа для покупателя. Используйте полученный код, чтобы сформировать QR-код.
> 
:::

## Authentication Headers

| Parameter | Required | Description |
| :--- | :--- | :--- |
| `Client-Id` | Yes | Unique Client ID from seller cabinet |
| `Api-Key` | Yes | API Key generated in seller cabinet |

## Request Body

Content-Type: `application/json`

::: details View Schema Definition
```json
{
  "$ref": "#/components/schemas/order.v1.OrderCodeGetRequest"
}
```
:::

## Responses

### HTTP 200 - Код выдачи заказа

::: details View Schema Definition
```json
{
  "$ref": "#/components/schemas/order.v1.OrderCodeGetResponse"
}
```
:::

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
curl -X POST "https://api-seller.ozon.ru/v1/order/code/get" \
  -H "Client-Id: YOUR_CLIENT_ID" \
  -H "Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```python [Python]
import requests

url = "https://api-seller.ozon.ru/v1/order/code/get"
headers = {
    "Client-Id": "YOUR_CLIENT_ID",
    "Api-Key": "YOUR_API_KEY",
    "Content-Type": "application/json"
}

response = requests.post(url, headers=headers, json={})
print(response.status_code, response.json())
```

```javascript [Node.js]
const response = await fetch("https://api-seller.ozon.ru/v1/order/code/get", {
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
