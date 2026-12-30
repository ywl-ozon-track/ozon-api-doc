---
title: "Получить статус отмены заявки на поставку"
description: "Получить статус отмены заявки на поставку"
---

# Получить статус отмены заявки на поставку

<Badge type="tip" text="POST" /> `/v1/supply-order/cancel/status`

## Обзор метода

- **Категория**：📌 FboSupplyRequest
- **HTTP-метод**：`POST`
- **URL запроса**：`https://api-seller.ozon.ru/v1/supply-order/cancel/status`

## Параметры запроса

| Параметр | Расположение | Обязательный | Описание |
| :--- | :--- | :--- | :--- |
| `Client-Id` | `header` | Нет | Идентификатор клиента (Client ID) |
| `Api-Key` | `header` | Нет | API-ключ продавца (API Key) |

## Тело запроса

Content-Type: `application/json`

```json
{
  "operation_id": "test-supply-cancel-12345-abcde-67890"
}
```

## Ответы сервера

### HTTP 200 - Статус отмены заявки на поставку

```json
{
  "status": "SUCCESS",
  "result": {
    "is_order_cancelled": true,
    "supplies": [
      {
        "supply_id": 3000007863,
        "is_supply_cancelled": true,
        "error_reasons": []
      },
      {
        "supply_id": 3000007864,
        "is_supply_cancelled": true,
        "error_reasons": []
      }
    ]
  },
  "error_reasons": []
}
```

### HTTP default - Ошибка

::: details Посмотреть схему данных (Schema)
```json
{
  "$ref": "#/components/schemas/googlerpcStatus"
}
```
:::

## Примеры кода

::: code-group
```bash [cURL]
curl -X POST "https://api-seller.ozon.ru/v1/supply-order/cancel/status" \
  -H "Client-Id: YOUR_CLIENT_ID" \
  -H "Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```python [Python]
import requests

url = "https://api-seller.ozon.ru/v1/supply-order/cancel/status"
headers = {
    "Client-Id": "YOUR_CLIENT_ID",
    "Api-Key": "YOUR_API_KEY",
    "Content-Type": "application/json"
}

response = requests.post(url, headers=headers, json={})
print(response.status_code, response.json())
```

```javascript [Node.js]
const response = await fetch("https://api-seller.ozon.ru/v1/supply-order/cancel/status", {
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
