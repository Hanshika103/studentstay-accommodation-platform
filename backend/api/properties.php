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

// Single property detail
if (isset($_GET['id'])) {
    $property_id = intval($_GET['id']);
    
    // Fetch property details
    $stmt = $pdo->prepare("SELECT * FROM properties WHERE id = ?");
    $stmt->execute([$property_id]);
    $property = $stmt->fetch();
    
    if (!$property) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Property not found.']);
        exit();
    }
    
    // Parse gallery images (stored as JSON array)
    if (!empty($property['images'])) {
        $property['images'] = json_decode($property['images'], true);
    } else {
        $property['images'] = [$property['image']]; // fallback to main image
    }
    
    // Fetch amenities for this property
    $stmt = $pdo->prepare("
        SELECT a.id, a.name 
        FROM amenities a
        JOIN property_amenities pa ON a.id = pa.amenity_id
        WHERE pa.property_id = ?
    ");
    $stmt->execute([$property_id]);
    $property['amenities'] = $stmt->fetchAll();
    
    // Get count of interested users
    $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM interested_users WHERE property_id = ?");
    $stmt->execute([$property_id]);
    $interestCount = $stmt->fetch();
    $property['interested_count'] = intval($interestCount['count']);
    
    // Check if the current logged-in user is interested in this property
    $property['is_interested'] = false;
    if (isset($_SESSION['user_id'])) {
        $stmt = $pdo->prepare("SELECT 1 FROM interested_users WHERE user_id = ? AND property_id = ?");
        $stmt->execute([$_SESSION['user_id'], $property_id]);
        if ($stmt->fetch()) {
            $property['is_interested'] = true;
        }
    }
    
    echo json_encode([
        'success' => true,
        'property' => $property
    ]);
    exit();
}

// Fetch all properties with optional filters
$city = isset($_GET['city']) ? trim($_GET['city']) : '';
$gender = isset($_GET['gender']) ? trim($_GET['gender']) : '';
$max_budget = isset($_GET['max_budget']) ? floatval($_GET['max_budget']) : 0;
$search = isset($_GET['search']) ? trim($_GET['search']) : '';

// Base query using GROUP_CONCAT for amenities in a single query
$query = "
    SELECT p.*, GROUP_CONCAT(a.name) as amenity_names
    FROM properties p
    LEFT JOIN property_amenities pa ON p.id = pa.property_id
    LEFT JOIN amenities a ON pa.amenity_id = a.id
    WHERE p.available = 1
";

$params = [];

if (!empty($city)) {
    $query .= " AND p.city = ?";
    $params[] = $city;
}

if (!empty($gender) && $gender !== 'Any') {
    $query .= " AND p.gender = ?";
    $params[] = $gender;
}

if ($max_budget > 0) {
    $query .= " AND p.price <= ?";
    $params[] = $max_budget;
}

if (!empty($search)) {
    $query .= " AND (p.name LIKE ? OR p.description LIKE ? OR p.city LIKE ?)";
    $searchParam = "%" . $search . "%";
    $params[] = $searchParam;
    $params[] = $searchParam;
    $params[] = $searchParam;
}

$query .= " GROUP BY p.id ORDER BY p.rating DESC";

try {
    $stmt = $pdo->prepare($query);
    $stmt->execute($params);
    $properties = $stmt->fetchAll();
    
    // Post-process to parse amenities names and add user shortlist flags
    $userShortlist = [];
    if (isset($_SESSION['user_id'])) {
        $shStmt = $pdo->prepare("SELECT property_id FROM interested_users WHERE user_id = ?");
        $shStmt->execute([$_SESSION['user_id']]);
        $userShortlist = $shStmt->fetchAll(PDO::FETCH_COLUMN);
    }
    
    foreach ($properties as &$p) {
        $p['amenities'] = !empty($p['amenity_names']) ? explode(',', $p['amenity_names']) : [];
        unset($p['amenity_names']);
        
        // Parse gallery images (JSON)
        if (!empty($p['images'])) {
            $p['images'] = json_decode($p['images'], true);
        } else {
            $p['images'] = [$p['image']];
        }
        
        $p['is_interested'] = in_array($p['id'], $userShortlist);
    }
    
    // Fetch unique cities for filter dropdown lists
    $citiesStmt = $pdo->query("SELECT DISTINCT city FROM properties WHERE available = 1 ORDER BY city");
    $cities = $citiesStmt->fetchAll(PDO::FETCH_COLUMN);

    echo json_encode([
        'success' => true,
        'properties' => $properties,
        'cities' => $cities
    ]);
} catch (\PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to fetch properties: ' . $e->getMessage()]);
}
?>
