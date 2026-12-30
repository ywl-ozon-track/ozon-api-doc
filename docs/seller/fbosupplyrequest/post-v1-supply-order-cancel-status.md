---
title: "获取статус отмены заявки на поставку"
description: "Получить статус отмены заявки на поставку"
---

# 获取статус отмены заявки на поставку

<Badge type="tip" text="POST" /> `/v1/supply-order/cancel/status`

## 接口概览

- **所属模块**：📌 FboSupplyRequest
- **请求方法**：`POST`
- **接口地址**：`https://api-seller.ozon.ru/v1/supply-order/cancel/status`

## 请求参数

| 参数名 | 位置 (In) | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `Client-Id` | `header` | 否 | 卖家后台唯一识别码 |
| `Api-Key` | `header` | 否 | 卖家后台生成的 API 访问令牌 |

## 请求体

Content-Type: `application/json`

```json
{
  "operation_id": "test-supply-cancel-12345-abcde-67890"
}
```

## 返回响应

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
