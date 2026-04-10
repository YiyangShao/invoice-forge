# Sprint Contract: invoice-form

**功能：** Invoice 表单
**验证步骤：**
1. 打开 http://localhost:3000
2. 在 "From" 区域填写：Name=John Doe, Company=Acme Inc, Address=123 Main St\nNew York NY, Email=john@example.com
3. 在 "Bill To" 区域填写：Name=Jane Smith, Company=Client Co, Address=456 Oak Ave\nLos Angeles CA, Email=jane@client.com
4. 在第一个 Item 行填写：Description=Web Development, Qty=10, UnitPrice=150
5. 点击 "+ Add Item" 添加第二个 Item
6. 在第二个 Item 行填写：Description=Design Work, Qty=5, UnitPrice=100
7. 设置 Tax Rate=10
8. 在 Notes 填写 "Thank you for your business"
9. 验证实时预览区显示所有填写的内容
