---
title: "获取статус добавления экземпляров"
description: "Получить статус добавления экземпляров"
---

# 获取статус добавления экземпляров

<Badge type="tip" text="POST" /> `/v5/fbs/posting/product/exemplar/status`

## 接口概览

- **所属模块**：📌 FBS&rFBSMarks
- **请求方法**：`POST`
- **接口地址**：`https://api-seller.ozon.ru/v5/fbs/posting/product/exemplar/status`

::: details 查看官方详细说明 (Официальное описание)
> Метод для получения статусов добавления экземпляров, переданных в методе [/v6/fbs/posting/product/exemplar/set](#operation/PostingAPI_FbsPostingProductExemplarSetV6). Также возвращает данные по этим экземплярам.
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
  "posting_number": "789456123-0002-3"
}
```

## 返回响应

### HTTP 200 - Статусы проверки экземпляров

```json
{
  "posting_number": "789456123-0002-3",
  "products": [
    {
      "exemplars": [
        {
          "exemplar_id": 10001,
          "gtd": "GTD100500700/2026/0215",
          "gtd_check_status": "SUCCESS",
          "gtd_error_codes": [],
          "is_gtd_absent": false,
          "is_rnpt_absent": false,
          "marks": [
            {
              "check_status": "SUCCESS",
              "error_codes": [],
              "mark": "01046000123456789ABCDEF12345678",
              "mark_type": "DATA_MATRIX"
            },
            {
              "check_status": "WARNING",
              "error_codes": [
                "MARK_EXPIRED"
              ],
              "mark": "QR1234567890ABCDEF987654321",
              "mark_type": "QR_CODE"
            }
          ],
          "rnpt": "RNPT100200300400500",
          "rnpt_check_status": "SUCCESS",
          "rnpt_error_codes": [],
          "weight": 1250,
          "weight_check_status": "SUCCESS",
          "weight_error_codes": []
        },
        {
          "exemplar_id": 10002,
          "gtd": "",
          "gtd_check_status": "ERROR",
          "gtd_error_codes": [
            "GTD_MISSING"
          ],
          "is_gtd_absent": true,
          "is_rnpt_absent": true,
          "marks": [
            {
              "check_status": "ERROR",
              "error_codes": [
                "MARK_INVALID_FORMAT"
              ],
              "mark": "INVALID_MARK_123",
              "mark_type": "UNKNOWN"
            }
          ],
          "rnpt": "",
          "rnpt_check_status": "ERROR",
          "rnpt_error_codes": [
            "RNPT_MISSING"
          ],
          "weight": 0,
          "weight_check_status": "ERROR",
          "weight_error_codes": [
            "WEIGHT_ZERO"
          ]
        }
      ],
      "product_id": 123456789,
      "sealing_allowed": false
    },
    {
      "exemplars": [
        {
          "exemplar_id": 20001,
          "gtd": "GTD200300400/2026/0301",
          "gtd_check_status": "WARNING",
          "gtd_error_codes": [
            "GTD_EXPIRED"
          ],
          "is_gtd_absent": false,
          "is_rnpt_absent": false,
          "marks": [
            {
              "check_status": "SUCCESS",
              "error_codes": [],
              "mark": "01046000987654321FEDCBA654321",
              "mark_type": "DATA_MATRIX"
            }
          ],
          "rnpt": "RNPT999888777666555",
          "rnpt_check_status": "WARNING",
          "rnpt_error_codes": [
            "RNPT_PARTIALLY_VALID"
          ],
          "weight": 3200,
          "weight_check_status": "SUCCESS",
          "weight_error_codes": []
        }
      ],
      "product_id": 987654321,
      "sealing_allowed": false
    }
  ],
  "status": "PROCESSING_COMPLETED"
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
curl -X POST "https://api-seller.ozon.ru/v5/fbs/posting/product/exemplar/status" \
  -H "Client-Id: YOUR_CLIENT_ID" \
  -H "Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```python [Python]
import requests

url = "https://api-seller.ozon.ru/v5/fbs/posting/product/exemplar/status"
headers = {
    "Client-Id": "YOUR_CLIENT_ID",
    "Api-Key": "YOUR_API_KEY",
    "Content-Type": "application/json"
}

response = requests.post(url, headers=headers, json={})
print(response.status_code, response.json())
```

```javascript [Node.js]
const response = await fetch("https://api-seller.ozon.ru/v5/fbs/posting/product/exemplar/status", {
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
