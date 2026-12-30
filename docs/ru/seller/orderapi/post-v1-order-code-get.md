---
title: "Получить код выдачи заказа"
description: "Получить код выдачи заказа"
---

# Получить код выдачи заказа

<Badge type="tip" text="POST" /> `/v1/order/code/get`

## Обзор метода

- **Категория**：📋 Управление заказами
- **HTTP-метод**：`POST`
- **URL запроса**：`https://api-seller.ozon.ru/v1/order/code/get`
- **Описание**：

> Метод возвращает код выдачи заказа для покупателя. Используйте полученный код, чтобы сформировать QR-код.
> 

## Заголовки авторизации

| Параметр | Обязательный | Описание |
| :--- | :--- | :--- |
| `Client-Id` | Да | Идентификатор клиента (Client ID) |
| `Api-Key` | Да | API-ключ продавца (API Key) |

## Тело запроса

Content-Type: `application/json`

::: details Посмотреть схему данных (Schema)
```json
{
  "$ref": "#/components/schemas/order.v1.OrderCodeGetRequest"
}
```
:::

## Ответы сервера

### HTTP 200 - Код выдачи заказа

::: details Посмотреть схему данных (Schema)
```json
{
  "$ref": "#/components/schemas/order.v1.OrderCodeGetResponse"
}
```
:::

### HTTP default - Ошибка

::: details Посмотреть схему данных (Schema)
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

## Примеры кода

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
