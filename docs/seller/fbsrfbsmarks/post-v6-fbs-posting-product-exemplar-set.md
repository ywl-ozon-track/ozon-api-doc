---
title: "检查与验证и сохранить данные экземпляров"
description: "Проверить и сохранить данные экземпляров"
---

# 检查与验证и сохранить данные экземпляров

<Badge type="tip" text="POST" /> `/v6/fbs/posting/product/exemplar/set`

## 接口概览

- **所属模块**：📌 FBS&rFBSMarks
- **请求方法**：`POST`
- **接口地址**：`https://api-seller.ozon.ru/v6/fbs/posting/product/exemplar/set`

::: details 查看官方详细说明 (Официальное описание)
> Асинхронный метод:
> - для проверки наличия экземпляров в обороте в системе «Честный ЗНАК»;
> - для сохранения данных экземпляров. 
> 
> Чтобы получить результаты проверок, используйте метод [/v5/fbs/posting/product/exemplar/status](#operation/PostingAPI_FbsPostingProductExemplarStatusV5). 
> Для получения данных о созданных экземплярах, используйте метод [/v6/fbs/posting/product/exemplar/create-or-get](#operation/PostingAPI_FbsPostingProductExemplarCreateOrGetV6).
> 
> Если у вас несколько одинаковых товаров в отправлении, укажите один `product_id` и массив `exemplars` для каждого товара из отправления.
> 
> Всегда передавайте полный набор данных по экземплярам и продуктам. 
> 
> Например, в вашей системе 10 экземпляров. 
> Вы передали их для проверки и сохранения. 
> Потом добавили в своей системе ещё 60 экземпляров.
> При повторной передаче экземпляров для проверки и сохранения укажите все экземпляры: и старые, и только что добавленные.
> 
> Код ответа 200 не гарантирует, что данные об экземплярах приняты. 
> Он указывает, что создана задача для добавления информации. 
> Чтобы проверить статус задачи, используйте метод [/v5/fbs/posting/product/exemplar/status](#operation/PostingAPI_FbsPostingProductExemplarStatusV5).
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
  "multi_box_qty": 1,
  "posting_number": "AB-12345678",
  "products": [
    {
      "exemplars": [
        {
          "exemplar_id": 1001,
          "gtd": "10719040/123456/1234567",
          "is_gtd_absent": false,
          "is_rnpt_absent": false,
          "marks": [
            {
              "mark": "0104630510533565216S96G2LpG8c",
              "mark_type": "KIZ"
            }
          ],
          "rnpt": "1234567890",
          "weight": 1500
        }
      ],
      "product_id": 987654
    }
  ]
}
```

## 返回响应

### HTTP 200 - Запрос обработан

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
curl -X POST "https://api-seller.ozon.ru/v6/fbs/posting/product/exemplar/set" \
  -H "Client-Id: YOUR_CLIENT_ID" \
  -H "Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```python [Python]
import requests

url = "https://api-seller.ozon.ru/v6/fbs/posting/product/exemplar/set"
headers = {
    "Client-Id": "YOUR_CLIENT_ID",
    "Api-Key": "YOUR_API_KEY",
    "Content-Type": "application/json"
}

response = requests.post(url, headers=headers, json={})
print(response.status_code, response.json())
```

```javascript [Node.js]
const response = await fetch("https://api-seller.ozon.ru/v6/fbs/posting/product/exemplar/set", {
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
