---
title: "获取商品"
description: "Получить информацию о маркировке товаров"
---

# 获取商品

<Badge type="tip" text="POST" /> `/v1/product/marking/info/list`

## 接口概览

- **所属模块**：📌 ProductMarking
- **请求方法**：`POST`
- **接口地址**：`https://api-seller.ozon.ru/v1/product/marking/info/list`

::: details 查看官方详细说明 (Официальное описание)
> Вы можете оставить обратную связь о работе метода в [комментариях](https://dev.ozon.ru/community/2442-Novye-metody-po-rabote-s-GTIN/) в сообществе разработчиков Ozon for dev.
> 
:::

## 请求参数

| 参数名 | 位置 (In) | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `Client-Id` | `header` | 否 | 卖家后台唯一识别码 |
| `Api-Key` | `header` | 否 | 卖家后台生成的 API 访问令牌 |

## 请求体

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

## 返回响应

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

::: details 查看数据结构定义 (Schema)
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

### HTTP 403 - Доступ запрещён

::: details 查看数据结构定义 (Schema)
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

### HTTP 404 - Ответ не найден

::: details 查看数据结构定义 (Schema)
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

### HTTP 409 - Конфликт запроса

::: details 查看数据结构定义 (Schema)
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

### HTTP 500 - Внутренняя ошибка сервера

::: details 查看数据结构定义 (Schema)
```json
{
  "$ref": "#/components/schemas/rpcStatus"
}
```
:::

## 调用示例代码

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
