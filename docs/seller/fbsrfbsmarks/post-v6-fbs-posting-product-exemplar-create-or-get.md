---
title: "获取данные созданных экземпляров"
description: "Получить данные созданных экземпляров"
---

# 获取данные созданных экземпляров

<Badge type="tip" text="POST" /> `/v6/fbs/posting/product/exemplar/create-or-get`

## 接口概览

- **所属模块**：📌 FBS&rFBSMarks
- **请求方法**：`POST`
- **接口地址**：`https://api-seller.ozon.ru/v6/fbs/posting/product/exemplar/create-or-get`

::: details 查看官方详细说明 (Официальное описание)
> Метод для получения информации по экземплярам товаров из отправления, переданных в методе [/v6/fbs/posting/product/exemplar/set](#operation/PostingAPI_FbsPostingProductExemplarSetV6).
> 
> Используйте метод для получения `exemplar_id`.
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
  "posting_number": "200039812931"
}
```

## 返回响应

### HTTP 200 - Данные экземпляров

```json
{
  "multi_box_qty": 2,
  "posting_number": "200039812931",
  "products": [
    {
      "exemplars": [
        {
          "exemplar_id": 1005001,
          "gtd": "10702020/1234567/А0123456",
          "is_gtd_absent": false,
          "is_rnpt_absent": false,
          "marks": [
            {
              "mark": "04612345678901!RU123456789ABC",
              "mark_type": "CIS"
            },
            {
              "mark": "01046123456789012121ABCDEFGHIJKLMNO",
              "mark_type": "GTIN"
            }
          ],
          "rnpt": "R0123456789",
          "weight": 1500
        },
        {
          "exemplar_id": 1005002,
          "gtd": null,
          "is_gtd_absent": true,
          "is_rnpt_absent": false,
          "marks": [
            {
              "mark": "04612345678902!RU987654321XYZ",
              "mark_type": "CIS"
            }
          ],
          "rnpt": "R9876543210",
          "weight": 1500
        }
      ],
      "has_imei": false,
      "is_gtd_needed": false,
      "is_jw_uin_needed": false,
      "is_mandatory_mark_needed": true,
      "is_mandatory_mark_possible": true,
      "is_rnpt_needed": true,
      "product_id": 987654321,
      "quantity": 2,
      "sealing_allowed": false,
      "is_weight_needed": true,
      "weight_max": 2000,
      "weight_min": 1000
    },
    {
      "exemplars": [
        {
          "exemplar_id": 1005003,
          "gtd": null,
          "is_gtd_absent": true,
          "is_rnpt_absent": true,
          "marks": [],
          "rnpt": null,
          "weight": 0
        }
      ],
      "has_imei": true,
      "is_gtd_needed": false,
      "is_jw_uin_needed": false,
      "is_mandatory_mark_needed": false,
      "is_mandatory_mark_possible": false,
      "is_rnpt_needed": false,
      "product_id": 987654322,
      "quantity": 1,
      "sealing_allowed": false,
      "is_weight_needed": false,
      "weight_max": 0,
      "weight_min": 0
    }
  ]
}
```

### HTTP default - Ошибка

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
curl -X POST "https://api-seller.ozon.ru/v6/fbs/posting/product/exemplar/create-or-get" \
  -H "Client-Id: YOUR_CLIENT_ID" \
  -H "Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```python [Python]
import requests

url = "https://api-seller.ozon.ru/v6/fbs/posting/product/exemplar/create-or-get"
headers = {
    "Client-Id": "YOUR_CLIENT_ID",
    "Api-Key": "YOUR_API_KEY",
    "Content-Type": "application/json"
}

response = requests.post(url, headers=headers, json={})
print(response.status_code, response.json())
```

```javascript [Node.js]
const response = await fetch("https://api-seller.ozon.ru/v6/fbs/posting/product/exemplar/create-or-get", {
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
