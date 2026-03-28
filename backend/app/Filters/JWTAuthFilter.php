<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Exception;

class JWTAuthFilter implements FilterInterface
{
    /**
     * @param RequestInterface $request
     * @param array|null       $arguments
     * @return mixed
     */
    public function before(RequestInterface $request, $arguments = null)
    {
        $header = $request->getServer('HTTP_AUTHORIZATION');
        if (!$header) {
            return service('response')->setJSON(['message' => 'Token Required'])->setStatusCode(401);
        }

        $token = explode(' ', $header)[1] ?? null;

        try {
            $key = getenv('JWT_SECRET') ?: 'your-very-secure-secret-key';
            $decoded = JWT::decode($token, new Key($key, 'HS256'));
            // Optionally store decoded user info in request
            $request->user = $decoded->data;
        } catch (Exception $e) {
            return service('response')->setJSON(['message' => 'Invalid or Expired Token'])->setStatusCode(401);
        }
    }

    /**
     * @param RequestInterface  $request
     * @param ResponseInterface $response
     * @param array|null        $arguments
     * @return mixed
     */
    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        // ...
    }
}
