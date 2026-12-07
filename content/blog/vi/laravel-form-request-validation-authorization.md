---
title: "Laravel: Form Request, Validation và Authorization"
excerpt: "Tách rule đầu vào khỏi controller và phân biệt validation với quyền thao tác trên resource."
date: "2026-12-07"
category: "Backend · Laravel"
updated: "2026-12-07"
---

Một API tạo công việc thường bắt đầu bằng vài dòng trong controller. Khi có nhiều workspace, câu hỏi khó hơn xuất hiện: nếu người dùng đổi `workspace_id` trong request thì có tạo task vào workspace của người khác được không? Chỉ kiểm tra title là chuỗi không giải quyết được việc này.

Bài này xây dựng luồng `POST /api/workspaces/7/tasks` cho Laravel 12. Cần có authentication bằng Sanctum, model `Workspace`, quan hệ `tasks()` và bảng task chứa title, priority, created_by. Đây là phần tích hợp vào ứng dụng đã có, không phải một project Laravel hoàn chỉnh.

## 1. Viết hợp đồng của endpoint trước

Payload được chấp nhận là `{"title":"Review pull request","priority":"normal"}`. Server lấy workspace từ route và người tạo từ phiên đăng nhập. Client không có quyền chọn `created_by`.

Trong ví dụ, thành viên workspace được tạo task; người ngoài bị từ chối. Nếu sản phẩm có vai trò read-only, phải đưa giới hạn đó vào policy. Quy tắc này là quyết định của ứng dụng mẫu, không phải hành vi mặc định của Laravel.

## 2. Kiểm tra quyền bằng Policy

Đăng ký `WorkspacePolicy` theo convention hoặc qua `Gate::policy`. Method `createTask(User $user, Workspace $workspace)` trả về kết quả `$workspace->members()->whereKey($user->id)->exists()`. Quan hệ `members()` cần được khai báo trước. Khi ấy `can('createTask', $workspace)` thực sự kiểm tra membership, thay vì luôn trả về true.

Form Request bên dưới gọi policy rồi kiểm tra payload. Laravel giải thích cơ chế này trong [Form Request validation](https://laravel.com/docs/12.x/validation#form-request-validation).

```php
// app/Http/Requests/StoreTaskRequest.php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreTaskRequest extends FormRequest
{
    public function authorize(): bool
    {
        $workspace = $this->route('workspace');
        return $this->user()?->can('createTask', $workspace) ?? false;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:160'],
            'priority' => ['required', 'in:low,normal,high'],
        ];
    }
}
```

Tên route parameter phải khớp `workspace`. Nếu đổi route thành `{team}` nhưng vẫn đọc `workspace`, authorization sẽ không nhận đúng model. Khi debug lỗi 403, kiểm tra binding và policy trước khi xóa kiểm tra quyền.

## 3. Chỉ ghi những field được chấp nhận

```php
// routes/api.php; import your controller first.
Route::middleware('auth:sanctum')->post(
    '/workspaces/{workspace}/tasks',
    [TaskController::class, 'store']
);

// TaskController::store; import these classes in the controller.
public function store(StoreTaskRequest $request, Workspace $workspace)
{
    $input = $request->validated();
    $task = $workspace->tasks()->create([
        'title' => $input['title'],
        'priority' => $input['priority'],
        'created_by' => $request->user()->id,
    ]);

    return response()->json(['data' => $task], 201);
}
```

`validated()` cung cấp dữ liệu đi qua rule. Controller vẫn chọn field tường minh, và quan hệ `tasks()` gắn task vào workspace từ route. Cần cấu hình `$fillable` tương ứng trong model; không bật mass assignment cho mọi field chỉ để hết lỗi.

## 4. Đọc kết quả từ phía frontend

| Tình huống | Kết quả cần kiểm tra |
| --- | --- |
| Thành viên gửi payload hợp lệ | 201, task mới thuộc workspace 7 |
| Thiếu title, gửi `Accept: application/json` | 422, có lỗi tại `errors.title` |
| Người ngoài workspace gửi payload hợp lệ | 403, không tạo task |
| Workspace không tồn tại | 404 từ route binding |
| Client thêm created_by của người khác | Task vẫn có created_by của người đăng nhập |

Đừng chỉ assert status 201: hãy đọc record vừa tạo và đối chiếu cả workspace, người tạo, title. Với trường hợp 403/422, xác nhận số task không tăng. Request chưa đăng nhập cần được kiểm tra riêng theo cấu hình middleware.

## Những nhầm lẫn thường gặp

Rule `exists` chứng minh record tồn tại, chưa chứng minh người gọi được dùng nó. Validation phía frontend giúp trải nghiệm tốt hơn nhưng không thay kiểm tra ở backend. Với endpoint update, chỉ `sometimes` cho field tùy chọn khi đó đúng là hợp đồng PATCH của sản phẩm. Khi trả lỗi về UI, giữ thông tin theo field để người dùng biết phải sửa ở đâu.

## Tài liệu tham khảo

- [Laravel 12 — Validation](https://laravel.com/docs/12.x/validation)
- [Laravel 12 — Authorization](https://laravel.com/docs/12.x/authorization)
