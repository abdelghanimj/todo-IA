<?php
use Illuminate\Support\Facades\Route;
Route::get('/', function () {
    return response()->json(['message' => 'Welcome to the API']);
});
Route::post('/register', [App\Http\Controllers\AuthController::class, 'register']);
Route::post('/login', [App\Http\Controllers\AuthController::class, 'Login']);
Route::middleware('jwt.auth')->group(function () {
    Route::post('/logout', [App\Http\Controllers\AuthController::class, 'logout']);
    Route::apiResource('tasks', App\Http\Controllers\TaskController::class);
});

?>