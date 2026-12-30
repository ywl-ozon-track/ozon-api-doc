---
title: "Редактирование товарного состава"
description: "Редактирование товарного состава"
---

# Редактирование товарного состава

<Badge type="tip" text="POST" /> `/v1/supply-order/content/update`

## 接口概览

- **所属模块**：📌 FboSupplyRequest
- **请求方法**：`POST`
- **接口地址**：`https://api-seller.ozon.ru/v1/supply-order/content/update`

::: details 查看官方详细说明 (Официальное описание)
> Метод для редактирования товарного состава в заявке на поставку.
> 
> Чтобы проверить статус редактирования, используйте метод [/v1/supply-order/content/update/status](#operation/SupplyOrderAPI_SupplyOrderContentUpdateStatus).
> 
:::

## 鉴权请求头

| 参数名 | 必填 | 说明 |
| :--- | :--- | :--- |
| `Client-Id` | 是 | 卖家后台唯一识别码 |
| `Api-Key` | 是 | 卖家后台生成的 API 访问令牌 |

## 请求体

Content-Type: `application/json`

```json
{
  "order_id": 2000007863,
  "supply_id": 3000007863,
  "items": [
    {
      "sku": 1000123456,
      "quantity": 10,
      "quant": 1
    },
    {
      "sku": 1000123457,
      "quantity": 5,
      "quant": 2
    },
    {
      "sku": 1000123458,
      "quantity": 20,
      "quant": 1
    }
  ]
}
```

## 返回响应

### HTTP 200 - Товарный состав обновлён

```json
{
  "operation_id": "test-content-update-12345-abcde-67890",
  "errors": []
}
```

### HTTP default - Ошибка

::: details 查看数据结构定义 (Schema)
```json
{
  "$ref": "#/components/schemas/googlerpcStatus"
}
```
:::

## 调用示例代码

::: code-group
```bash [cURL]
curl -X POST "https://api-seller.ozon.ru/v1/supply-order/content/update" \
  -H "Client-Id: YOUR_CLIENT_ID" \
  -H "Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```python [Python]
import requests

url = "https://api-seller.ozon.ru/v1/supply-order/content/update"
headers = {
    "Client-Id": "YOUR_CLIENT_ID",
    "Api-Key": "YOUR_API_KEY",
    "Content-Type": "application/json"
}

response = requests.post(url, headers=headers, json={})
print(response.status_code, response.json())
```

```javascript [Node.js]
const response = await fetch("https://api-seller.ozon.ru/v1/supply-order/content/update", {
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
