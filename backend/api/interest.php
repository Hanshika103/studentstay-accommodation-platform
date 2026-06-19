<?php
if (isset($_SERVER['HTTP_ORIGIN'])) {
    header("Access-Control-Allow-Origin: " . $_SERVER['HTTP_ORIGIN']);
} else {
    header("Access-Control-Allow-Origin: *");
}
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

require_once __DIR__ . '/../config/db.php';

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Unauthorized. Please login to use this feature.']);
    exit();
}

$user_id = $_SESSION['user_id'];

// 1. POST: Add or Remove interested property (Toggle)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    $property_id = isset($input['property_id']) ? intval($input['property_id']) : 0;

    if ($property_id <= 0) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid property ID.']);
        exit();
    }

    // Verify property exists
    $stmt = $pdo->prepare("SELECT id FROM properties WHERE id = ?");
    $stmt->execute([$property_id]);
    if (!$stmt->fetch()) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Property not found.']);
        exit();
    }

    // Check if record already exists
    $stmt = $pdo->prepare("SELECT 1 FROM interested_users WHERE user_id = ? AND property_id = ?");
    $stmt->execute([$user_id, $property_id]);
    $alreadyInterested = $stmt->fetch();

    if ($alreadyInterested) {
        // Remove interest (Untoggle)
        $stmt = $pdo->prepare("DELETE FROM interested_users WHERE user_id = ? AND property_id = ?");
        $stmt->execute([$user_id, $property_id]);
        
        echo json_encode([
            'success' => true,
            'is_interested' => false,
            'message' => 'Removed from shortlist.'
        ]);
    } else {
        // Add interest (Toggle)
        $stmt = $pdo->prepare("INSERT INTO interested_users (user_id, property_id) VALUES (?, ?)");
        $stmt->execute([$user_id, $property_id]);
        
        echo json_encode([
            'success' => true,
            'is_interested' => true,
            'message' => 'Added to shortlist.'
        ]);
    }
    exit();
}

// 2. GET: Fetch shortlisted properties for the current user
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $query = "
            SELECT p.*, GROUP_CONCAT(a.name) as amenity_names
            FROM properties p
            JOIN interested_users iu ON p.id = iu.property_id
            LEFT JOIN property_amenities pa ON p.id = pa.property_id
            LEFT JOIN amenities a ON pa.amenity_id = a.id
            WHERE iu.user_id = ?
            GROUP BY p.id
            ORDER BY p.id DESC
        ";
        
        $stmt = $pdo->prepare($query);
        $stmt->execute([$user_id]);
        $properties = $stmt->fetchAll();

        foreach ($properties as &$p) {
            $p['amenities'] = !empty($p['amenity_names']) ? explode(',', $p['amenity_names']) : [];
            unset($p['amenity_names']);
            
            // Parse gallery images (JSON)
            if (!empty($p['images'])) {
                $p['images'] = json_decode($p['images'], true);
            } else {
                $p['images'] = [$p['image']];
            }
            
            $p['is_interested'] = true; // since it's from user's shortlisted list
        }

        echo json_encode([
            'success' => true,
            'properties' => $properties
        ]);
    } catch (\PDOException $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Failed to fetch shortlist: ' . $e->getMessage()]);
    }
    exit();
}
?>
