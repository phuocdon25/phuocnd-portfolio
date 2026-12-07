---
title: "Laravel: Form Requests, Validation, and Authorization"
excerpt: "Separate input rules from controllers and distinguish validation from resource authorization."
date: "2026-12-07"
category: "Backend · Laravel"
updated: "2026-12-07"
---

A create-task endpoint becomes a security problem as soon as it belongs to a workspace. Validating a title does not establish whether the caller may create something in workspace 7. This walkthrough separates those decisions.

The integration targets Laravel 12 with Sanctum authentication, a Workspace model, a tasks relationship, and task columns title, priority, and created_by. It assumes that application scaffolding already exists.

## 1. Define the contract

`POST /api/workspaces/7/tasks` accepts `{"title":"Review pull request","priority":"normal"}`. The route determines the workspace; authentication determines the creator. Neither value should be accepted as an unrestricted body field.

For this example, members can create tasks. A product with read-only members would need an additional role check.

## 2. Make authorization meaningful

Register a WorkspacePolicy by convention or with `Gate::policy`. Its `createTask(User $user, Workspace $workspace)` method can return `$workspace->members()->whereKey($user->id)->exists()`. Define that membership relationship first. Calling an undefined ability is not a substitute for implementing the policy.

Laravel documents the request lifecycle in [Form Requests](https://laravel.com/docs/12.x/validation#form-request-validation).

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

The route parameter must be named workspace. A parameter named team will not supply the expected model here. Investigate binding and policy registration when an authorized member receives 403.

## 3. Save explicit fields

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

Configure the model's fillable fields accordingly. The relationship supplies the workspace association, while created_by comes from the authenticated user. Avoid enabling unrestricted mass assignment to work around a configuration error.

## 4. Verify outcomes, including rejected writes

An authorized valid request should return 201 and persist the expected title, workspace, and creator. Missing title with an `Accept: application/json` header should return 422 with errors.title. An authenticated outsider should receive 403 with no new row. A missing bound workspace should return 404.

Try adding another user's created_by to an otherwise valid payload. The saved creator must still be the caller. This tests the security boundary more usefully than checking the response status alone.

## Common mistakes

An exists rule establishes existence, not permission. Browser validation improves feedback but cannot enforce server authorization. For partial updates, decide which fields may be omitted before using sometimes rules. Keep field-specific errors in the UI so readers can connect a rejected request to the input that needs correction.

## References

- [Laravel 12 — Validation](https://laravel.com/docs/12.x/validation)
- [Laravel 12 — Authorization](https://laravel.com/docs/12.x/authorization)
