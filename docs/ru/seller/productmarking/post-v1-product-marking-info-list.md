---
title: "Получить информацию о маркировке товаров"
description: "Получить информацию о маркировке товаров"
---

# Получить информацию о маркировке товаров

<Badge type="tip" text="POST" /> `/v1/product/marking/info/list`

## Обзор метода

- **Категория**：📌 ProductMarking
- **HTTP-метод**：`POST`
- **URL запроса**：`https://api-seller.ozon.ru/v1/product/marking/info/list`
- **Описание**：

> Вы можете оставить обратную связь о работе метода в [комментариях](https://dev.ozon.ru/community/2442-Novye-metody-po-rabote-s-GTIN/) в сообществе разработчиков Ozon for dev.
> 

## Параметры запроса

| Параметр | Расположение | Обязательный | Описание |
| :--- | :--- | :--- | :--- |
| `Client-Id` | `header` | Нет | Идентификатор клиента (Client ID) |
| `Api-Key` | `header` | Нет | API-ключ продавца (API Key) |

## Тело запроса

Content-Type: `application/json`

```json
{
  "cursor": "",
  "filter": {
    "block_status": [
      "ON_MARKET"
    ],
    "marking_filter": "IS_MARKING",
    "tracking_systems": [
      "RNPT"
    ]
  },
  "limit": 100,
  "skus": [
    "226132199"
  ]
}
```

## Ответы сервера

### HTTP 200 - Информация о маркировке товаров

```json
{
  "cursor": "",
  "response": [
    {
      "blocked_status": "ON_MARKET",
      "cis_count": 1,
      "gtins": [],
      "is_editable": false,
      "is_item_expiring": false,
      "is_marking": true,
      "is_mercury": false,
      "is_rnpt": false,
      "marking_code_type": "INDIVIDUAL",
      "marking_data_type": "EXEMPLAR",
      "restriction_date": "2021-06-01T00:00:00Z",
      "sku": 226132199,
      "tnved": "6402993100",
      "validation_statuses": [
        "GTIN_NOT_REGISTERED"
      ]
    }
  ]
}
```

### HTTP 400 - Неверный параметр

::: details Посмотреть схему данных (Schema)
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

### HTTP 403 - Доступ запрещён

::: details Посмотреть схему данных (Schema)
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

### HTTP 404 - Ответ не найден

::: details Посмотреть схему данных (Schema)
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

### HTTP 409 - Конфликт запроса

::: details Посмотреть схему данных (Schema)
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

### HTTP 500 - Внутренняя ошибка сервера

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
curl -X POST "https://api-seller.ozon.ru/v1/product/marking/info/list" \
  -H "Client-Id: YOUR_CLIENT_ID" \
  -H "Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```python [Python]
import requests

url = "https://api-seller.ozon.ru/v1/product/marking/info/list"
headers = {
    "Client-Id": "YOUR_CLIENT_ID",
    "Api-Key": "YOUR_API_KEY",
    "Content-Type": "application/json"
}

response = requests.post(url, headers=headers, json={})
print(response.status_code, response.json())
```

```javascript [Node.js]
const response = await fetch("https://api-seller.ozon.ru/v1/product/marking/info/list", {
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
