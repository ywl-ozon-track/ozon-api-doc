---
title: "SupplyOrderContentUpdateValidation"
description: "Проверить новый товарный состав"
---

# SupplyOrderContentUpdateValidation

<Badge type="tip" text="POST" /> `/v1/supply-order/content/update/validation`

## Endpoint Overview

- **Category**：📌 FboSupplyRequest
- **Method**：`POST`
- **Request URL**：`https://api-seller.ozon.ru/v1/supply-order/content/update/validation`

::: details View Official Description (Russian)
> Используйте этот метод, если в [/v1/supply-order/content/update/status](#operation/SupplyOrderAPI_SupplyOrderContentUpdateStatus) вы получили ошибку `SUPPLY_CONTENT_NOT_VALID`.
:::

## Authentication Headers

| Parameter | Required | Description |
| :--- | :--- | :--- |
| `Client-Id` | Yes | Unique Client ID from seller cabinet |
| `Api-Key` | Yes | API Key generated in seller cabinet |

## Request Body

Content-Type: `application/json`

```json
{
  "new_bundle_id": "test-bundle-12345-abcde-67890",
  "supply_id": 3000007863
}
```

## Responses

### HTTP 200 - Успешно

```json
{
  "editing_errors": [],
  "validated_assortment": {
    "approved_items": [
      {
        "sku": 1000123456,
        "offer_id": "test-offer-123456",
        "name": "Тестовый товар 1",
        "barcode": "test-barcode-123456789",
        "quantity": 10,
        "origin_quantity": 10,
        "quant": 1,
        "total_volume_in_litres": 15.5,
        "origin_total_volume_in_litres": 15.5,
        "sku_quantity_limit": 100,
        "item_link": "https://test-example.com/product/123456"
      },
      {
        "sku": 1000123457,
        "offer_id": "test-offer-123457",
        "name": "Тестовый товар 2",
        "barcode": "test-barcode-123456790",
        "quantity": 5,
        "origin_quantity": 5,
        "quant": 2,
        "total_volume_in_litres": 8.2,
        "origin_total_volume_in_litres": 8.2,
        "sku_quantity_limit": 50,
        "item_link": "https://test-example.com/product/123457"
      }
    ],
    "rejected_items": [],
    "total_approved_item_count": 2,
    "total_approved_quantity": 15,
    "total_approved_volume_in_litres": 23.7,
    "total_rejected_item_count": 0,
    "total_restricted_item_count": 0
  }
}
```

### HTTP default - Ошибка

::: details View Schema Definition
```json
{
  "$ref": "#/components/schemas/googlerpcStatus"
}
```
:::

## Code Examples

::: code-group
```bash [cURL]
curl -X POST "https://api-seller.ozon.ru/v1/supply-order/content/update/validation" \
  -H "Client-Id: YOUR_CLIENT_ID" \
  -H "Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```python [Python]
import requests

url = "https://api-seller.ozon.ru/v1/supply-order/content/update/validation"
headers = {
    "Client-Id": "YOUR_CLIENT_ID",
    "Api-Key": "YOUR_API_KEY",
    "Content-Type": "application/json"
}

response = requests.post(url, headers=headers, json={})
print(response.status_code, response.json())
```

```javascript [Node.js]
const response = await fetch("https://api-seller.ozon.ru/v1/supply-order/content/update/validation", {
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
