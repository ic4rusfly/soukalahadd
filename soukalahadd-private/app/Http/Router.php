<?php

declare(strict_types=1);

namespace SoukAlAhad\Http;

use SoukAlAhad\Support\Container;

/**
 * Minimal pattern router: literal segments plus {name} placeholders.
 */
final class Router
{
    /** @var list<array{method: string, pattern: string, regex: string, names: list<string>, handler: array{0: string, 1: string}}> */
    private array $routes = [];

    public function get(string $pattern, array $handler): self
    {
        return $this->add('GET', $pattern, $handler);
    }

    public function post(string $pattern, array $handler): self
    {
        return $this->add('POST', $pattern, $handler);
    }

    /** @param list<string> $methods */
    public function match(array $methods, string $pattern, array $handler): self
    {
        foreach ($methods as $method) {
            $this->add($method, $pattern, $handler);
        }

        return $this;
    }

    private function add(string $method, string $pattern, array $handler): self
    {
        $pattern = '/' . trim($pattern, '/');
        if ($pattern === '') {
            $pattern = '/';
        }

        [$regex, $names] = $this->compile($pattern);

        $this->routes[] = [
            'method' => $method,
            'pattern' => $pattern,
            'regex' => $regex,
            'names' => $names,
            'handler' => $handler,
        ];

        return $this;
    }

    /**
     * @return array{0: string, 1: list<string>}
     */
    private function compile(string $pattern): array
    {
        $names = [];
        $regex = preg_replace_callback(
            '#\{([a-zA-Z_][a-zA-Z0-9_]*)(?::([^}]+))?\}#',
            static function (array $matches) use (&$names): string {
                $names[] = $matches[1];
                $constraint = $matches[2] ?? '[^/]+';

                return '(' . $constraint . ')';
            },
            $pattern
        ) ?? $pattern;

        return ['#^' . $regex . '$#', $names];
    }

    /**
     * @return array{handler: array{0: string, 1: string}, params: array<string, string>}|null
     */
    public function dispatch(string $method, string $path): ?array
    {
        $pathMatched = false;

        foreach ($this->routes as $route) {
            if (preg_match($route['regex'], $path, $matches) !== 1) {
                continue;
            }

            $pathMatched = true;
            if ($route['method'] !== $method) {
                continue;
            }

            array_shift($matches);
            $params = [];
            foreach ($route['names'] as $index => $name) {
                $params[$name] = $matches[$index] ?? '';
            }

            return ['handler' => $route['handler'], 'params' => $params];
        }

        if ($pathMatched) {
            $allowed = [];
            foreach ($this->routes as $route) {
                if (preg_match($route['regex'], $path) === 1) {
                    $allowed[$route['method']] = true;
                }
            }

            throw HttpException::methodNotAllowed(array_keys($allowed));
        }

        return null;
    }

    /**
     * Runs the matched handler and returns its response.
     */
    public function run(string $method, string $path, Container $container): Response
    {
        $match = $this->dispatch($method, $path);

        if ($match === null) {
            throw HttpException::notFound();
        }

        [$class, $action] = $match['handler'];
        $controller = $container->make($class);

        if (!method_exists($controller, $action)) {
            throw new \RuntimeException('Missing controller action: ' . $class . '::' . $action);
        }

        $request = $container->make(Request::class);
        $result = $controller->{$action}($request, ...array_values($match['params']));

        if ($result instanceof Response) {
            return $result;
        }

        if (is_string($result)) {
            return Response::create($result);
        }

        if (is_array($result)) {
            return JsonResponse::from($result);
        }

        throw new \RuntimeException('Controller action must return a Response, string or array.');
    }

    /** @return list<array{method: string, pattern: string}> */
    public function all(): array
    {
        return array_map(
            static fn (array $route): array => ['method' => $route['method'], 'pattern' => $route['pattern']],
            $this->routes
        );
    }
}
